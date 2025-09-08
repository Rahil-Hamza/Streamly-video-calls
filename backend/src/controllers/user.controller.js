import User from "../models/User.js";
import FriendRequest from "../models/FriendRequest.js";

export async function getRecommendedUsers(req, res) {
  try {
    const currentUserId = req.user._id; // req.user.id is also ok ??
    const currentUser = req.user;

    const recommendedUsers = await User.find({
      $and: [
        { _id: { $ne: currentUserId } }, // Exclude current user
        { _id: { $nin: currentUser.friends } }, // Exclude friends
        { isOnboarded: true },
      ],
    });
    res.status(200).json(recommendedUsers);
  } catch (error) {
    console.error(
      "Error fetching recommended users in getRecommendedUsers controller:",
      error.message
    );
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getMyfriends(req, res) {
  try {
    const user = await User.findById(req.user._id)
      .select("friends")
      .populate(
        "friends",
        "fullName profilePic nativeLanguage learningLanguage location bio"
      );

    res.status(200).json(user.friends);
  } catch (err) {
    console.error(
      "Error fetching friends in getMyfriends controller:",
      err.message
    );
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function sendFriendRequest(req, res) {
  try {
    const recipientId = req.params.id;
    const myId = req.user.id;

    // prevent sending request to yourself
    if (myId == recipientId) {
      return res
        .status(400)
        .json({ message: "You cannot send a friend request to yourself" });
    }

    // Check if the recipient exists
    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({ message: "Recipient not found" });
    }

    if (recipient.friends.includes(myId)) {
      return res
        .status(400)
        .json({ message: "You are already friends with this user" });
    }
    // Check if the friend request already exists
    const existingRequest = await FriendRequest.findOne({
      $or: [
        { sender: myId, recipient: recipientId },
        { sender: recipientId, recipient: myId },
      ],
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "Friend request already exists between you and this user ",
      });
    }

    // Create a new friend request
    const friendRequest = await FriendRequest.create({
      sender: myId,
      recipient: recipientId,
    });

    res.status(201).json(friendRequest);
  } catch (error) {
    console.error("Error sending friend request controller :", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function acceptFriendRequest(req, res) {
  try {
    //const recipientId = req.user.id;
    const { id: requestId } = req.params; // requestId is the _id of the friend request doc, not the sender’s ID.

    const friendRequest = await FriendRequest.findById(requestId);

    if (!friendRequest) {
      return res.status(404).json({ message: "Friend request not found" });
    }

    // verify that the current user is the recipient of the friend request
    if (friendRequest.recipient.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not authorized to accept this friend request",
      });
    }
    friendRequest.status = "accepted"; // Update the status of the friend request
    await friendRequest.save();

    // Add each other to friends list
    //$addToSet ensures that the user is added only if they are not already in the array
    const senderId = friendRequest.sender; // fixed
    const recipientId = friendRequest.recipient;

    await User.findByIdAndUpdate(senderId, {
      $addToSet: { friends: recipientId },
    });
    await User.findByIdAndUpdate(recipientId, {
      $addToSet: { friends: senderId },
    });

    // // Delete the friend request
    // await FriendRequest.findByIdAndDelete(friendRequest._id); // Extra thing

    res.status(200).json({ message: "Friend request accepted" });
  } catch (error) {
    console.error("Error accepting friend request controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getFriendRequests(req, res) {
  try {
    const incomingReqs = await FriendRequest.find({
      recipient: req.user.id,
      status: "pending",
    }).populate(
      "sender", // change to sender from recipient
      "fullName profilePic nativeLanguage learningLanguage "
    );

    const acceptedReqs = await FriendRequest.find({
      sender: req.user.id,
      status: "accepted",
    }).populate(
      "recipient",
      "fullName profilePic nativeLanguage learningLanguage "
    );

    res.status(200).json({
      incomingReqs,
      acceptedReqs,
    });
  } catch (error) {
    console.log(
      "Error fetching friend requests in getFriendRequests controller:",
      error.message
    );
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getOutgoingFriendReqs(req, res) {
  try {
    const outgoingRequests = await FriendRequest.find({
      sender: req.user.id,
      status: "pending",
    }).populate(
      "recipient",
      "fullName profilePic nativeLanguage learningLanguage"
    );

    res.status(200).json(outgoingRequests);
  } catch (error) {
    console.error(
      "Error fetching outgoing friend requests in getOutgoingFriendReqs controller:",
      error.message
    );
    res.status(500).json({ message: "Internal server error" });
  }
}
