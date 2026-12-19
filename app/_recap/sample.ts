export const releases = { projects: 4, launches: 12, fixes: 55 };
export const totalUpdates = releases.launches + releases.fixes;

export const moments = [
  { month: "April", title: "First 10K", photo: "run" },
  { month: "June", title: "Mountain air", photo: "alps" },
  { month: "August", title: "Live music", photo: "concert" },
  { month: "November", title: "New York", photo: "city" },
];

export const reflections = {
  original: {
    headline: "September felt heavy. Were meetings the reason?",
    plan: "Keep one afternoon meeting-free each week.",
    action:
      "Block Wednesday afternoons for four weeks. Note your energy at the end of each one.",
  },
  corrected: {
    headline: "The late handoffs took a toll. Mentoring was worth keeping.",
    plan: "Move release handoffs before 6 pm.",
    action:
      "Assign a handoff owner each Monday. Check after four releases how many nights ran late.",
  },
};
