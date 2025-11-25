import { Stack, StackProps } from "aws-cdk-lib";
import { LambdaIntegration, RestApi } from "aws-cdk-lib/aws-apigateway";
import { Construct } from "constructs";

interface ApiStackProps extends StackProps {
  helloLambdaIntegration: LambdaIntegration
}

export class ApiStacks extends Stack {

    constructor(scope: Construct, id: string, props: ApiStackProps){
        super(scope, id, props);

       const ApiResource =  new RestApi(this, 'ApiStack');
       const lambdaresource = ApiResource.root.addResource('spaceApi');
       lambdaresource.addMethod('GET', props.helloLambdaIntegration);
    }

    
}