#!/usr/bin/env node

/**
 * 🏥 RESISTONE - HEALTH CHECK
 * 
 * Script de vérification de santé du projet
 * Vérifie la configuration, les fichiers essentiels et les dépendances
 * 
 * Usage: node health-check.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Couleurs pour le terminal
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

let totalChecks = 0;
let passedChecks = 0;
let failedChecks = 0;
let warnings = 0;

function log(message, type = 'info') {
  const prefix = {
    success: `${colors.green}✅`,
    error: `${colors.red}❌`,
    warning: `${colors.yellow}⚠️`,
    info: `${colors.cyan}ℹ️`,
  };
  
  console.log(`${prefix[type]} ${message}${colors.reset}`);
  
  if (type === 'success') passedChecks++;
  if (type === 'error') failedChecks++;
  if (type === 'warning') warnings++;
  totalChecks++;
}

function section(title) {
  console.log(`\n${colors.blue}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`);
  console.log(`${colors.blue}  ${title}${colors.reset}`);
  console.log(`${colors.blue}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n`);
}

function checkFileExists(filePath, name) {
  const fullPath = path.join(__dirname, filePath);
  if (fs.existsSync(fullPath)) {
    log(`${name} existe`, 'success');
    return true;
  } else {
    log(`${name} manquant : ${filePath}`, 'error');
    return false;
  }
}

function checkDirectory(dirPath, name) {
  const fullPath = path.join(__dirname, dirPath);
  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory()) {
    const files = fs.readdirSync(fullPath);
    log(`${name} existe (${files.length} fichiers)`, 'success');
    return true;
  } else {
    log(`${name} manquant : ${dirPath}`, 'error');
    return false;
  }
}

function checkEnvExample() {
  const envPath = path.join(__dirname, '.env.example');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf-8');
    const requiredVars = [
      'VITE_BUILDER_PUBLIC_API_KEY',
      'VITE_SITE_URL',
      'VITE_CONTACT_EMAIL',
    ];
    
    let allPresent = true;
    requiredVars.forEach(varName => {
      if (!content.includes(varName)) {
        log(`Variable manquante dans .env.example: ${varName}`, 'error');
        allPresent = false;
      }
    });
    
    if (allPresent) {
      log('.env.example contient toutes les variables requises', 'success');
    }
    return allPresent;
  } else {
    log('.env.example manquant', 'error');
    return false;
  }
}

function checkPackageJson() {
  const pkgPath = path.join(__dirname, 'package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
    
    // Vérifier les dépendances essentielles
    const requiredDeps = [
      '@builder.io/react',
      'react',
      'react-dom',
      'motion',
      'lucide-react',
      'tailwindcss'
    ];
    
    let allPresent = true;
    requiredDeps.forEach(dep => {
      if (!pkg.dependencies[dep]) {
        log(`Dépendance manquante: ${dep}`, 'error');
        allPresent = false;
      }
    });
    
    if (allPresent) {
      log('Toutes les dépendances essentielles sont présentes', 'success');
    }
    
    // Vérifier les scripts
    const requiredScripts = ['dev', 'build', 'preview'];
    requiredScripts.forEach(script => {
      if (pkg.scripts[script]) {
        log(`Script "${script}" configuré`, 'success');
      } else {
        log(`Script "${script}" manquant`, 'error');
      }
    });
    
    return allPresent;
  } else {
    log('package.json manquant', 'error');
    return false;
  }
}

function checkPages() {
  const pagesDir = path.join(__dirname, 'pages');
  if (!fs.existsSync(pagesDir)) {
    log('Dossier pages/ manquant', 'error');
    return false;
  }
  
  const requiredPages = [
    'HomePage.tsx',
    'ParticuliersPage.tsx',
    'ProfessionnelsPage.tsx',
    'AboutPage.tsx',
    'ContactPage.tsx',
    'BlogPage.tsx',
    'BlogPostPage.tsx',
    'CalculatorPage.tsx'
  ];
  
  let allPresent = true;
  requiredPages.forEach(page => {
    const pagePath = path.join(pagesDir, page);
    if (fs.existsSync(pagePath)) {
      log(`Page ${page} existe`, 'success');
    } else {
      log(`Page ${page} manquante`, 'error');
      allPresent = false;
    }
  });
  
  return allPresent;
}

function checkComponents() {
  const componentsDir = path.join(__dirname, 'components');
  if (!fs.existsSync(componentsDir)) {
    log('Dossier components/ manquant', 'error');
    return false;
  }
  
  const criticalComponents = [
    'SEOHead.tsx',
    'Navigation.tsx',
    'Footer.tsx',
    'Hero.tsx',
    'ColorGallery.tsx',
    'ProductCards.tsx',
    'FAQ.tsx',
    'ContactSection.tsx'
  ];
  
  let allPresent = true;
  criticalComponents.forEach(comp => {
    const compPath = path.join(componentsDir, comp);
    if (fs.existsSync(compPath)) {
      log(`Composant ${comp} existe`, 'success');
    } else {
      log(`Composant ${comp} manquant`, 'error');
      allPresent = false;
    }
  });
  
  return allPresent;
}

function checkDocumentation() {
  const docs = [
    { file: 'README.md', name: 'README principal' },
    { file: 'DEPLOIEMENT.md', name: 'Guide déploiement' },
    { file: 'CONTRIBUTING.md', name: 'Guide contribution' },
    { file: 'CURSOR_INTEGRATION.md', name: 'Guide Cursor' },
    { file: 'PROJET_FINAL.md', name: 'Résumé projet' }
  ];
  
  let allPresent = true;
  docs.forEach(({ file, name }) => {
    if (!checkFileExists(file, name)) {
      allPresent = false;
    }
  });
  
  return allPresent;
}

function checkGlobals() {
  const globalsPath = path.join(__dirname, 'styles', 'globals.css');
  if (fs.existsSync(globalsPath)) {
    const content = fs.readFileSync(globalsPath, 'utf-8');
    
    // Vérifier les imports Tailwind
    if (content.includes('@import "tailwindcss"')) {
      log('Import Tailwind CSS présent', 'success');
    } else {
      log('Import Tailwind CSS manquant dans globals.css', 'warning');
    }
    
    // Vérifier les tokens de design
    if (content.includes('@theme')) {
      log('Tokens de design (@theme) présents', 'success');
    } else {
      log('Tokens de design manquants', 'warning');
    }
    
    return true;
  } else {
    log('styles/globals.css manquant', 'error');
    return false;
  }
}

function checkBuilderRegistry() {
  const registryPath = path.join(__dirname, 'builder-registry.tsx');
  if (fs.existsSync(registryPath)) {
    const content = fs.readFileSync(registryPath, 'utf-8');
    
    // Vérifier les imports Builder.io
    if (content.includes('@builder.io/react')) {
      log('Import Builder.io présent', 'success');
    } else {
      log('Import Builder.io manquant', 'error');
    }
    
    // Compter les composants enregistrés
    const matches = content.match(/Builder\.registerComponent/g);
    if (matches) {
      log(`${matches.length} composants enregistrés dans Builder.io`, 'success');
    } else {
      log('Aucun composant enregistré', 'warning');
    }
    
    return true;
  } else {
    log('builder-registry.tsx manquant', 'error');
    return false;
  }
}

function printSummary() {
  console.log(`\n${colors.blue}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`);
  console.log(`${colors.blue}  RÉSUMÉ${colors.reset}`);
  console.log(`${colors.blue}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n`);
  
  console.log(`Total de vérifications : ${totalChecks}`);
  console.log(`${colors.green}✅ Succès : ${passedChecks}${colors.reset}`);
  console.log(`${colors.red}❌ Échecs : ${failedChecks}${colors.reset}`);
  console.log(`${colors.yellow}⚠️  Avertissements : ${warnings}${colors.reset}`);
  
  const score = Math.round((passedChecks / totalChecks) * 100);
  console.log(`\nScore de santé : ${score}%`);
  
  if (score === 100) {
    console.log(`\n${colors.green}🎉 PARFAIT ! Le projet est en excellent état.${colors.reset}`);
  } else if (score >= 80) {
    console.log(`\n${colors.green}✅ BON ! Le projet est prêt pour le développement.${colors.reset}`);
  } else if (score >= 60) {
    console.log(`\n${colors.yellow}⚠️  ATTENTION ! Quelques problèmes à corriger.${colors.reset}`);
  } else {
    console.log(`\n${colors.red}❌ CRITIQUE ! Le projet nécessite des corrections importantes.${colors.reset}`);
  }
  
  console.log();
}

function main() {
  console.log(`\n${colors.cyan}╔═══════════════════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.cyan}║                                                       ║${colors.reset}`);
  console.log(`${colors.cyan}║        🏥  RESISTONE - HEALTH CHECK v1.0             ║${colors.reset}`);
  console.log(`${colors.cyan}║                                                       ║${colors.reset}`);
  console.log(`${colors.cyan}╚═══════════════════════════════════════════════════════╝${colors.reset}\n`);
  
  section('📦 Fichiers de Configuration');
  checkFileExists('package.json', 'package.json');
  checkEnvExample();
  checkFileExists('builder-registry.tsx', 'builder-registry.tsx');
  checkFileExists('App.tsx', 'App.tsx');
  
  section('📄 Package.json');
  checkPackageJson();
  
  section('📑 Pages (8 pages attendues)');
  checkPages();
  
  section('🧩 Composants Critiques');
  checkComponents();
  
  section('📁 Dossiers Essentiels');
  checkDirectory('components', 'components/');
  checkDirectory('components/ui', 'components/ui/');
  checkDirectory('pages', 'pages/');
  checkDirectory('styles', 'styles/');
  
  section('🎨 Styles & Design');
  checkGlobals();
  
  section('🎯 Builder.io');
  checkBuilderRegistry();
  
  section('📚 Documentation');
  checkDocumentation();
  
  section('📄 Fichiers Additionnels');
  checkFileExists('wordpress-acf-structure.json', 'Structure WordPress ACF');
  
  printSummary();
  
  console.log(`${colors.cyan}Pour plus d'informations, consultez README.md${colors.reset}\n`);
}

// Exécuter le script
main();
