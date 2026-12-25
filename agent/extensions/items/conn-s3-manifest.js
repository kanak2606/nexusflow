export function buildPayload(params = {}) {
  return {
    connector: "conn-s3-manifest",
    name: "S3 Asset Upload Manifest",
    group: "Developer",
    status: "staged",
    topic: params.topic || "S3 Asset Upload Manifest",
    timestamp: new Date().toISOString()
  };
}

export default {
  id: "conn-s3-manifest",
  kind: "connector",
  title: "S3 Asset Upload Manifest",
  category: "media",
  description: "Generates bucket key paths, content types, and cache headers",
  async preview(params = {}) {
    return buildPayload(params);
  }
};
