import { App } from "aws-cdk-lib";
import { Datastacks } from "./stacks/Datastacks";
import { LambdaStack } from "./stacks/lambdaStack";
import { ApiStacks } from "./stacks/ApiStacks";

const app = new App();
const spaceTable = new Datastacks(app, "Datastacks");
const lambdastack = new LambdaStack(app, "LambdaStack",{
      spaceTableName: spaceTable.spaceTable
});
new ApiStacks(app, "ApiStacks", {
   helloLambdaIntegration: lambdastack.lambdaintegration
})