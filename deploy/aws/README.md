# Running the contact API on AWS (optional)

The website itself is static and runs on Netlify for free. The Go API is only needed if you want the
contact form to store messages instead of opening the visitor's mail client. This guide uses
**AWS App Runner** (runs a container, gives you HTTPS) and **MongoDB Atlas** (managed MongoDB with a free tier).

> Costs: App Runner is billed per use and is not free. Check current AWS pricing before you start, set a
> budget alert in the AWS Billing console, and delete the service when you no longer need it.

## 1. Database: MongoDB Atlas

1. Create a free M0 cluster at mongodb.com/atlas.
2. Create a database user with a strong password.
3. Network access: allow the outbound IPs of your App Runner service (or 0.0.0.0/0 while testing).
4. Copy the connection string, e.g. `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net`.

## 2. Image: push to Amazon ECR

```bash
AWS_REGION=eu-west-1          # or eu-central-1, close to Luxembourg
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
REPO=portfolio-contact-api

aws ecr create-repository --repository-name $REPO --region $AWS_REGION
aws ecr get-login-password --region $AWS_REGION | \
  docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

docker build -t $REPO ./api
docker tag $REPO:latest $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$REPO:latest
docker push $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$REPO:latest
```

## 3. Service: AWS App Runner

In the App Runner console: **Create service → Container registry → Amazon ECR**, pick the image, port `8080`,
health check path `/healthz`, and these environment variables:

| Variable | Value |
|---|---|
| `MONGO_URI` | your Atlas connection string (store it as a secret, e.g. in AWS Secrets Manager) |
| `ALLOWED_ORIGINS` | `https://jabintasnimurmy.com` |
| `TRUST_PROXY` | `true` (App Runner sits behind a load balancer) |
| `IP_SALT` | a long random string |

App Runner gives you a URL such as `https://xxxx.eu-west-1.awsapprunner.com`.

## 4. Connect the website

In Netlify, add the environment variable `NEXT_PUBLIC_CONTACT_API_URL` = the App Runner URL, then trigger a new deploy.
Test the form on the live site and check the `messages` collection in Atlas.
