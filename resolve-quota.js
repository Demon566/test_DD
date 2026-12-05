// Use the default quota only when the configured quota is null or undefined. Zero is valid.
function resolveQuota(configuredQuota, defaultQuota) {
  return configuredQuota ?? defaultQuota;
}

module.exports = resolveQuota;
