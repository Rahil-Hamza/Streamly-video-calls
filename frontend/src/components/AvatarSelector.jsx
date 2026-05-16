const BOY_AVATARS = [
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e53523e8e24936f0704284f_peep-17.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535ae8d39923990755a2e7_peep-79.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535b9cd8713177a910e39b_peep-85.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e53588fd399239e9b54dc11_peep-59.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e53566fc992503ea6c77af5_peep-41.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e5353362b568a99fd167467_peep-21.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e5354cd550b76669af352ba_peep-32.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e5357ae7371bb53cf9ec160_peep-52.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535273f5fa1a8f72f4e08c_peep-19.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535c46519705265ba6fc80_peep-91.png",
];

const GIRL_AVATARS = [
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535d897488c25a204b12ff_peep-102.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535cdd460080b7cf8fb54f_peep-96.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e5356129588e0430c7e22d9_peep-38.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e53517fc6b2492d63287d6d_peep-11.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535a30d871312cf4100aed_peep-73.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535bd3460080e5d68ef5ac_peep-87.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e5359767371bb36089febe4_peep-67.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e5358c87371bb618f9f6b25_peep-61.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535741f5fa1a13a1f8f233_peep-48.png",
  "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535902c9925085c4c9b4f8_peep-63.png",
  // "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535d6cf5fa1a7f84fd610f_peep-101.png",
  // "https://cdn.prod.website-files.com/5e51c674258ffe10d286d30a/5e535c2cf5fa1a249bfcafc9_peep-90.png",
];

const AvatarSelector = ({ formState, setFormState }) => {
  return (
    <div className="w-full space-y-6">
      {/* Male */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-primary">
          Male Avatars
        </h3>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
          {BOY_AVATARS.map((avatar, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() =>
                setFormState({
                  ...formState,
                  profilePic: avatar,
                })
              }
              className="avatar transition-all duration-200 hover:scale-105"
            >
              <div
                className={`w-20 rounded-full overflow-hidden bg-base-300 border-4 transition-all duration-200 ${
  formState.profilePic === avatar
    ? "border-[hsl(var(--p))] scale-105"
    : "border-transparent"
}`}
              >
                <img src={avatar} alt="avatar" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Female */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-primary">
          Female Avatars
        </h3>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
          {GIRL_AVATARS.map((avatar, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() =>
                setFormState({
                  ...formState,
                  profilePic: avatar,
                })
              }
              className="avatar transition-all duration-200 hover:scale-105"
            >
              <div
                className={`w-20 rounded-full overflow-hidden bg-base-300 border-4 transition-all duration-200 ${
  formState.profilePic === avatar
    ? "border-[hsl(var(--p))] scale-105"
    : "border-transparent"
}`}
              >
                <img src={avatar} alt="avatar" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AvatarSelector;
