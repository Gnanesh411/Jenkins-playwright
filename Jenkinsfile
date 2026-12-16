pipeline {
  agent any
  options { timestamps() }
  environment {
    NODE_ENV = 'test'
    CI = '1'
  }
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Clean Previous Reports') {
      steps {
        powershell '''
          $paths = @('playwright-report', 'allure-results', 'test-results.json', 'test-results.xml')
          foreach ($path in $paths) {
            if (Test-Path -LiteralPath $path) {
              Remove-Item -LiteralPath $path -Recurse -Force
            }
          }
        '''
      }
    }
    stage('Install Dependencies') {
      steps {
        powershell 'npm ci'
      }
    }
    stage('Install Playwright Chrome') {
      steps {
        powershell 'npx playwright install chrome'
      }
    }
    stage('Run Single Smoke Test') {
      steps {
        powershell 'npm run test:jenkins:smoke'
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**,test-results.json,test-results.xml,allure-results/**', allowEmptyArchive: true
      junit testResults: 'test-results.xml', allowEmptyResults: true
      allure includeProperties: false, results: [[path: 'allure-results']]
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'playwright-report',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])
      emailext(
        subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
        body: """
          <h2>Playwright Test Build</h2>
          <p><b>Job:</b> ${env.JOB_NAME}</p>
          <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
          <p><b>Status:</b> ${currentBuild.currentResult}</p>
          <p><a href="${env.BUILD_URL}">Open Jenkins Build</a></p>
        """,
        recipientProviders: [requestor()],
        mimeType: 'text/html'
      )
    }
    success {
      powershell '''
        if (Test-Path -LiteralPath 'allure-results') {
          Remove-Item -LiteralPath 'allure-results' -Recurse -Force
        }
      '''
    }
  }
}
