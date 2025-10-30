#!groovy
// Jenkins CI/CD Pipeline Configuration
// Note: This configuration file needs to be adapted to your CI/CD infrastructure

def appId = "react-project-template"

def config = [
    application: [
        name: appId,
    ],
    additionalStashes : [
        buildFragment: [
            includes: "dist/"
        ],
    ],
    cache: [
        strategy: 'mountAsDockerVolume',
        tool: 'npm'
    ],
    buildFlow: [
        PULL_REQUEST : [],
        DEVELOPMENT : ["Build", "Compile"],
        RELEASE : [],
    ],
    branchMatcher: [
        RELEASE: ['main'],
        DEVELOPMENT: ['^(?!main$).*$']
    ],
    localTest: [
            image: 'node:20-slim',
            cmd: "npm test && npm run lint",
            archives: ['reports']
    ],
    build: [
        image    : "node:20-slim",
        cmd      : "npx pnpm install && npm run build",
        artifacts        : ['dist/'],
        cache            : [
            strategy     : 'mountAsDockerVolume',
            isolation    : 'pipeline',
            dirs         : ['~/.local/share/pnpm/store'],
            tool         : 'pnpm',
        ]
    ],
]

// Configure your pipeline according to your CI/CD setup
node {
    stage('Checkout') {
        checkout scm
    }
    
    stage('Install') {
        sh 'npx pnpm install'
    }
    
    stage('Lint') {
        sh 'npm run lint'
    }
    
    stage('Test') {
        sh 'npm test'
    }
    
    stage('Build') {
        sh 'npm run build'
    }
}