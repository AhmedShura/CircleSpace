export default {
  worker: {
    name: "circlespace",
    compatibilityDate: "2026-11-28",
    assets: {
      basePath: "/circlespace",
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.01 },
    },
  },
};
