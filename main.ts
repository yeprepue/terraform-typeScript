import { Construct } from "constructs";
import { App, TerraformStack } from "cdktf";
import { AwsProvider } from "@cdktf/provider-aws/lib/provider";
import { S3Bucket } from "@cdktf/provider-aws/lib/s3-bucket";

class MyStack extends TerraformStack {
  constructor(scope: Construct, id: string) {
    super(scope, id);

    // Configurar AWS
    new AwsProvider(this, "aws", {
      region: "us-east-1"
    });

    // Crear un bucket S3 simple
    new S3Bucket(this, "my-first-bucket", {
      bucket: `mi-bucket-de-prueba-${Math.floor(Math.random() * 10000)}`,
      tags: {
        Name: "mi-primer-bucket",
        Environment: "dev"
      }
    });
  }
}

const app = new App();
new MyStack(app, "learn-cdktf");
app.synth();