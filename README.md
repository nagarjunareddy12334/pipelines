# GitHub Actions & CI/CD Pipeline Practice

## Project Overview

This repository contains hands-on practice and implementations of CI/CD pipelines using GitHub Actions.

The objective is to understand workflow automation, CI/CD fundamentals, Docker integration, Node.js application testing, and automated build processes.

## Technologies Used

- Git & GitHub
- GitHub Actions
- YAML
- Docker
- Docker Hub
- Node.js
- NPM
- ESLint
- Jest

---

# Day 1 – Introduction to GitHub Actions

### Topics Covered

- Introduction to GitHub Actions
- CI/CD fundamentals
- Understanding workflows
- Workflow YAML configuration
- Jobs and steps
- GitHub Actions runners
- Workflow triggers
- Push and Pull Request events
- Manual workflow execution

### Hands-on Implementation

- Created a GitHub repository.
- Configured GitHub Actions workflows.
- Created YAML workflow files.
- Configured workflow triggers.
- Executed workflows using GitHub Actions.
- Verified workflow execution in the Actions tab.

### Learning Outcome

Understood GitHub Actions fundamentals and learned how to automate tasks using workflows.

---

# Day 2 – GitHub Actions Secrets, Variables and Docker Integration

### Topics Covered

- GitHub Actions Secrets
- Repository Variables
- Environment Variables
- Docker fundamentals
- Dockerfile configuration
- Docker Hub authentication
- Docker image building
- Docker image pushing

### Hands-on Implementation

- Configured GitHub repository secrets.
- Created Docker Hub username and access token secrets.
- Configured Docker build and push workflow.
- Integrated Docker Buildx.
- Built Docker images using GitHub Actions.
- Pushed Docker images to Docker Hub.
- Troubleshot workflow execution issues.

### Learning Outcome

Learned how to manage sensitive credentials securely and automate Docker image building and publishing using GitHub Actions.

---

# Day 3 – CI Pipeline for Node.js Project

### Goal

Create an automated CI pipeline for a Node.js application.

### Topics Covered

- Install dependencies
- NPM dependency management
- Cache npm modules
- Code linting using ESLint
- Unit testing using Jest
- Application build
- Artifact upload

### Pipeline Workflow

1. Checkout source code.
2. Setup Node.js environment.
3. Install dependencies using npm.
4. Cache npm modules.
5. Execute ESLint checks.
6. Run unit tests using Jest.
7. Build the application.
8. Upload build artifacts.

### Hands-on Implementation

- Created a Node.js application.
- Configured package.json.
- Generated package-lock.json.
- Configured ESLint.
- Created Jest unit test cases.
- Implemented GitHub Actions CI workflow.
- Configured npm caching.
- Generated application build output.
- Uploaded build files as artifacts.

### Learning Outcome

Implemented an automated Node.js CI pipeline with dependency installation, npm caching, linting, unit testing, application building, and artifact uploading.

---

## Repository Structure

```text
pipelines/
│
├── .github/
│   └── workflows/
│       ├── day1-workflow.yml
│       ├── day2-docker.yml
│       └── day3-nodejs-ci.yml
│
└── README.md
```

*Note: Update the workflow filenames above according to the actual files available in your repository.*
# Day 4 – Artifact Management using GitHub Actions

## Goal

Learn how to store, upload, download, manage, and share build outputs using GitHub Actions artifacts.

## Topics Covered

- Upload Artifact
- Download Artifact
- Artifact Retention
- Sharing Artifacts Between Jobs
- Deploy Using Artifacts

## What is Artifact Management?

Artifacts are files or collections of files generated during a GitHub Actions workflow.

They help store build outputs, test reports, deployment packages, and other generated files. Artifacts can also be transferred between different jobs in a workflow.

## Hands-on Implementation

- Created an artifact management workflow using GitHub Actions.
- Configured the Node.js application build process.
- Generated build output inside the `dist` directory.
- Uploaded the build folder using `actions/upload-artifact@v4`.
- Configured artifact retention for 7 days.
- Downloaded uploaded artifacts using `actions/download-artifact@v4`.
- Shared artifacts between multiple jobs using job dependencies.
- Verified downloaded artifact files.
- Implemented a deployment simulation using downloaded artifacts.

## Pipeline Workflow

The artifact management pipeline consists of the following stages:

1. **Checkout:** Retrieves source code from the GitHub repository.
2. **Setup Node.js:** Configures the Node.js environment.
3. **Install Dependencies:** Installs project dependencies using npm.
4. **Build Application:** Generates application build files inside the `dist` directory.
5. **Upload Artifact:** Uploads the generated build folder as a GitHub Actions artifact.
6. **Download Artifact:** Downloads the uploaded artifact in another job.
7. **Verify Artifact:** Checks the downloaded build files.
8. **Deploy Application:** Copies downloaded files into the deployment directory.

## GitHub Actions Configuration

The workflow uses the following GitHub Actions:

| Action | Purpose |
|---|---|
| `actions/checkout@v4` | Checkout repository code |
| `actions/setup-node@v4` | Setup Node.js environment |
| `actions/upload-artifact@v4` | Upload build artifacts |
| `actions/download-artifact@v4` | Download build artifacts |

## Artifact Retention

Configured artifact retention using:

```yaml
- name: Upload Build Artifact
  uses: actions/upload-artifact@v4
  with:
    name: nodejs-build
    path: dist/
    retention-days: 7
```

The uploaded artifact is retained for 7 days.

## Sharing Artifacts Between Jobs

Used the `needs` keyword to ensure the download job executes only after the build job completes successfully.

```yaml
download:
  runs-on: ubuntu-latest
  needs: build
```

The downloaded artifact is stored inside the `downloaded-build/` directory.

## Deployment

Implemented a basic deployment simulation by copying the downloaded build files into a separate deployment directory.

```bash
mkdir -p deployment
cp -r downloaded-build/* deployment/
```

Verified the deployment files using:

```bash
ls -la deployment/
```

## Expected Results

- Node.js application build completed successfully.
- Build folder uploaded as an artifact.
- Artifact retention configured for 7 days.
- Uploaded artifact downloaded successfully.
- Build files shared between workflow jobs.
- Downloaded files verified.
- Deployment simulation completed successfully.

## Learning Outcomes

- Understood GitHub Actions artifact management.
- Learned artifact uploading and downloading.
- Understood artifact retention policies.
- Learned how to share artifacts between multiple jobs.
- Practiced transferring build outputs between pipeline stages.
- Understood how artifacts can be used in deployment workflows.
# Day 5 – Multi-Job Workflows (GitHub Actions)

## 1. Task Objective

Create and implement a multi-job GitHub Actions workflow to understand how multiple jobs execute in a CI/CD pipeline using sequential and parallel execution.

## 2. Topics Covered

- Jobs in GitHub Actions
- Job dependencies using `needs`
- Sequential execution
- Parallel execution
- Workflow execution order
- Multi-job pipeline configuration

## 3. Project Structure

```text
pipelines/
│
├── app/
│   └── index.js
│
├── Dockerfile
│
└── .github/
    └── workflows/
        └── multi-job.yml
```

## 4. Workflow Implementation

Created a GitHub Actions workflow containing four jobs:

1. **Test:** Executes the application using Node.js and verifies the application.
2. **Build:** Performs the application build process.
3. **Docker:** Builds a Docker image using the Dockerfile.
4. **Deploy:** Demonstrates the deployment stage.

## 5. Job Dependencies

Implemented the `needs` keyword to establish dependencies between jobs.

```yaml
build:
  needs: test

docker:
  needs: build

deploy:
  needs: docker
```

This ensures that jobs execute sequentially, with each job starting after its dependent job completes successfully.

## 6. Parallel Execution

Implemented parallel execution by running independent jobs simultaneously.

Used the `needs` keyword to ensure that the final Build job starts only after the required parallel jobs complete successfully.

## 7. Expected Execution Flow

```text
Test
  |
  v
Build
  |
  v
Docker
  |
  v
Deploy
```

## 8. Hands-on Tasks

- Created a multi-job GitHub Actions workflow.
- Configured sequential execution using job dependencies.
- Implemented parallel job execution.
- Integrated Node.js application testing.
- Built a Docker image using GitHub Actions.
- Verified workflow execution through the GitHub Actions tab.
- Identified and fixed an application file path issue during testing.

## 9. Learning Outcome

Gained practical knowledge of multi-job workflows, job dependencies, sequential and parallel execution, and how to organize different stages of a CI/CD pipeline using GitHub Actions.
# Day 6 – Matrix Strategy in GitHub Actions

## 1. Task Objective

Implement a Matrix Strategy in GitHub Actions to execute multiple jobs with different configurations. Understand how to run the same workflow across multiple Node.js versions and operating system environments.

## 2. Topics Covered

- Matrix Strategy in GitHub Actions
- Matrix configurations
- Multiple Node.js versions
- Operating system-based execution
- Parallel job execution
- `fail-fast` configuration
- `include` and `exclude` options
- Workflow execution on Ubuntu

## 3. Hands-on Implementation

### Step 1: Create a GitHub Repository

Create a repository named `pipelines` and configure the project files.

### Step 2: Configure the Matrix Strategy

Create a workflow file:

`.github/workflows/matrix.yml`

Configure the matrix to execute jobs using different Node.js versions.

### Step 3: Configure the Workflow

```yaml
name: Matrix Strategy Workflow

on:
  push:
    branches:
      - main
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest

    strategy:
      fail-fast: false
      matrix:
        node-version: [18, 20, 22]

    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}

      - name: Install Dependencies
        run: npm install

      - name: Run Tests
        run: npm test
```

### Step 4: Execute the Workflow

- Push the workflow configuration to GitHub.
- Open the Actions tab.
- Verify the matrix jobs.
- Check execution logs for each Node.js version.
- Identify and resolve workflow errors.

## 4. Issues Faced

- Encountered an `ENOENT` error during npm installation.
- The workflow could not locate the `package.json` file.
- Identified the project directory and file path configuration issue.
- Worked on resolving the workflow execution issue on Ubuntu.

## 5. Learning Outcomes

- Understood Matrix Strategy implementation.
- Learned how to execute multiple jobs in parallel.
- Practiced testing applications with different Node.js versions.
- Understood workflow execution and debugging.
- Learned how to identify and resolve npm dependency installation errors.

## 6. Final Outcome

Implemented and tested a GitHub Actions Matrix Strategy workflow on Ubuntu. Practiced parallel execution across multiple Node.js versions and worked on resolving project configuration and dependency installation issues.

## 7. Tools Used

- GitHub
- GitHub Actions
- Ubuntu Runner
- Node.js
- npm
- YAML

# Day 7 – GitHub Environments & Multi-Environment Deployment

## Project Overview

This project demonstrates how to implement multi-environment deployments using GitHub Actions.

The objective is to understand how GitHub Environments work and how to manage application deployments across different stages of a CI/CD pipeline, including Dev, QA, Staging, and Production.

It also covers environment protection rules, deployment restrictions, and manual approval mechanisms.

## Objectives

- Understand GitHub Environments.
- Configure multiple deployment environments.
- Implement automatic Dev deployment.
- Configure QA deployment.
- Understand manual Staging deployment.
- Implement Production deployment with manual approval.
- Configure Environment Protection Rules.
- Manage environment-specific secrets.

## Technologies Used

- GitHub
- GitHub Actions
- YAML
- Ubuntu Latest
- CI/CD Pipeline

## Environments

| Environment | Deployment Type | Purpose |
|---|---|---|
| Dev | Automatic | Initial development deployment |
| QA | Sequential | Application testing |
| Staging | Manual | Pre-production validation |
| Production | Approval Required | Final application deployment |

## Project Structure

```text
github-environments/
│
├── .github/
│   └── workflows/
│       └── deployment.yml
│
└── README.md
```

## Workflow Triggers

The workflow supports two triggers:

### 1. Push Trigger

```yaml
on:
  push:
    branches:
      - develop
```

Whenever code is pushed to the develop branch, the GitHub Actions workflow starts automatically.

### 2. Manual Trigger

```yaml
workflow_dispatch:
```

Allows users to trigger the workflow manually from the GitHub Actions interface.

## Deployment Workflow

The pipeline follows this sequence:

1. Developer pushes code to the develop branch.
2. GitHub Actions workflow starts automatically.
3. Dev environment deployment executes.
4. QA deployment executes after Dev succeeds.
5. Staging deployment executes after QA succeeds.
6. Production deployment waits for authorized approval when protection rules are configured.
7. Production deployment completes after approval.

## GitHub Environment Configuration

Navigate to:

Repository → Settings → Environments

Create the following environments:

- dev
- qa
- staging
- production

### Environment Protection Rules

Configure the following settings:

**Staging**
- Configure manual deployment or approval requirements.
- Restrict deployment branches if required.

**Production**
- Enable Required Reviewers.
- Add authorized reviewers.
- Configure deployment branch restrictions.
- Require approval before production deployment.

Note: GitHub Environment protection rules must be configured separately in repository settings. Job dependencies alone do not provide manual approval.

## Environment Secrets

Configure environment-specific secrets when connecting actual deployment infrastructure.

Examples:

- SERVER_HOST
- SERVER_USERNAME
- SERVER_SSH_KEY
- DOCKER_USERNAME
- DOCKER_PASSWORD

Secrets should never be hardcoded in workflow files.

## GitHub Actions Workflow

Workflow file:

`.github/workflows/deployment.yml`

The workflow contains four jobs:

- dev
- qa
- staging
- production

Each job uses the corresponding GitHub Environment and executes sequentially using the `needs` keyword.

The current workflow uses echo commands for demonstration. Actual deployment commands can be added later.

## Important GitHub Actions Concepts

| Keyword | Description |
|---|---|
| name | Defines workflow name |
| on | Defines workflow triggers |
| push | Automatically triggers workflow |
| workflow_dispatch | Manually triggers workflow |
| jobs | Defines workflow jobs |
| runs-on | Specifies runner environment |
| environment | Connects job to GitHub Environment |
| needs | Defines job dependencies |
| steps | Defines individual tasks |
| uses | Executes an existing GitHub Action |
| run | Executes shell commands |

## Execution Steps

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd github-environments
```

### Step 2: Create Workflow Directory

```bash
mkdir -p .github/workflows
```

### Step 3: Create Workflow File

```bash
touch .github/workflows/deployment.yml
```

Add the multi-environment deployment YAML configuration.

### Step 4: Push Code to GitHub

```bash
git add .
git commit -m "Implement GitHub Environments"
git push origin develop
```

### Step 5: Verify Workflow

1. Open your GitHub repository.
2. Navigate to the Actions tab.
3. Select Multi-Environment Deployment.
4. Verify each job execution.
5. Check environment deployment history.
6. Verify Production approval requirements.

## Expected Results

- Dev deployment executes automatically.
- QA deployment runs after Dev.
- Staging deployment follows QA, with a separately configured manual gate when required.
- Production deployment waits for authorized approval.
- Deployment status is visible in GitHub Actions.

## Learning Outcomes

After completing this practical, I understood:

- How GitHub Environments work.
- How to configure Dev, QA, Staging, and Production.
- How to implement sequential job execution.
- How to use the `needs` keyword.
- How to configure environment protection rules.
- How to manage manual deployment approvals.
- How to implement controlled CI/CD deployment workflows.

## Conclusion

Successfully explored GitHub Environments and implemented a multi-environment deployment workflow using GitHub Actions.

This practical helped me understand how deployment pipelines can be controlled across different environments and how approval mechanisms improve deployment security and reliability.

---

**Day 7 – GitHub Environments**

**Topic:** Multi-Environment Deployment using GitHub Actions

**Status:** Practical Implementation

