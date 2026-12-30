export const QUERY_KEYS = {
  // Auth
  currentUser: ["me"],
  login: ["login"],
  register: ["register"],
  forgotPassword: ["forgotPassword"],
  resetPassword: ["resetPassword"],
  verifyOTP: ["verifyOTP"],

  // Classes
  enrolledClasses: ["enrolledClasses"],
  // Starts with the key above, so invalidating that one refreshes searches too.
  enrolledClassesSearch: (query: string) => ["enrolledClasses", { query }],
  classById: (id: string) => ["class", id],
  classMembers: (id: string) => ["classMembers", id],

  // Join requests
  joinRequests: ["joinRequests"],
  joinRequestsCount: ["joinRequestsCount"],

  // Posts
  classPosts: (classId: string) => ["classPosts", classId],

  // Materials
  classMaterials: (classId: string, query = "") => [
    "classMaterials",
    classId,
    { query },
  ],

  // Comments
  postComments: (postId: string) => ["postComments", postId],
};

export const PUBLIC_PATHS = new Set([
  "/",
  "/login",
  "/register",
  "/forgot-password",
]);
export const PROTECTED_PREFIXES = ["/home"];

// Public, disposable credentials created by the server's `npm run seed:demo`.
export const DEMO_ACCOUNTS = {
  teacher: {
    email: "demo.teacher@himvidhya.app",
    password: "DemoTeacher123!",
  },
  student: {
    email: "demo.student@himvidhya.app",
    password: "DemoStudent123!",
  },
} as const;
