export default {
  extends: ["@commitlint/config-conventional"],
  ignores: [
    (message) => message.startsWith("!fu") || message.startsWith("!fixup"),
  ],
};
