"use client";

import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import CodeBlock from "@/components/CodeBlock";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import {
  ExternalLink,
  Package,
  Layers,
  CheckCircle2,
  AlertTriangle,
  GitBranch,
  Terminal,
  ShieldCheck,
  FileText,
} from "lucide-react";

export default function PackagesPage() {
  const installDart = "dart pub add nepal_address";
  const installFlutter = "flutter pub add nepal_address_flutter";

  const pubspecYaml = `dependencies:
  nepal_address: ^0.1.0
  nepal_address_flutter: ^0.1.0`;

  const importDart = `import 'package:nepal_address/nepal_address.dart';
import 'package:nepal_address_flutter/nepal_address_flutter.dart';`;

  const dartUsageCode = `import 'package:nepal_address/nepal_address.dart';

void main() {
  // Hierarchical Queries
  final districtsInKoshi = NepalAddress.getDistrictsByProvinceId(1);
  for (final d in districtsInKoshi) {
    print('\${d.nameEn} (\${d.nameNp})');
  }

  final localLevelsInBhojpur = NepalAddress.getLocalLevelsByDistrictId(1);
  final wardsInShadanand = NepalAddress.getWardsByLocalLevelId(1);

  // Bilingual & Phonetic Search
  final englishResults = NepalAddress.search('Kathmandu');
  final nepaliResults = NepalAddress.search('काठमाडौँ');
  final phoneticResults = NepalAddress.search('Katmandu'); // Matches "Kathmandu"

  // Structured Address Formatting
  final address = SelectedAddress.fromEntities(
    province: NepalAddress.getProvinceById(3),
    district: NepalAddress.getDistrictById(27),
    localLevel: NepalAddress.getLocalLevelById(307),
    wardNumber: 1,
  );

  print(address.en);        // "Ward 1, Kathmandu, Kathmandu, Bagmati Province"
  print(address.np);        // "वडा नं. १, काठमाण्डौं, काठमाडौँ, बाग्मती प्रदेश"
  print(address.bilingual); // "Ward 1 (वडा नं. १), Kathmandu (काठमाण्डौं)..."
}`;

  const flutterUsageCode = `import 'package:flutter/material.dart';
import 'package:nepal_address/nepal_address.dart';
import 'package:nepal_address_flutter/nepal_address_flutter.dart';

// 1. Integration inside a standard Flutter Form with built-in validation
NepalAddressFormField(
  showWard: true,
  language: NepalAddressLanguage.bilingual,
  requiredLevels: const {
    NepalAddressLevel.province,
    NepalAddressLevel.district,
    NepalAddressLevel.localLevel,
    NepalAddressLevel.ward,
  },
  onSaved: (SelectedAddress? address) {
    print('Saved Address: \${address?.bilingual}');
  },
)

// 2. Standalone Cascading Picker for custom workflows
NepalAddressPicker(
  showWard: true,
  language: NepalAddressLanguage.english,
  initialValue: const SelectedAddress(provinceId: 1),
  onChanged: (SelectedAddress address) {
    print('Selected: \${address.en}');
  },
)`;

  return (
    <PageTransition>
      <section className="section-padding pt-28 min-h-screen">
        <div className="container-narrow mx-auto w-full space-y-16">
          {/* 1. Hero Section */}
          <AnimatedSection>
            <div className="text-center max-w-4xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary">
                <Package className="w-3.5 h-3.5" />
                <span>Published on pub.dev • Monorepo</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-foreground tracking-tight">
                <span className="font-mono text-primary">nepal_address</span> &{" "}
                <span className="font-mono gradient-text">nepal_address_flutter</span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                An offline-first, zero-dependency Dart and Flutter monorepo providing comprehensive administrative division data, bilingual search, structured address formatting, and cascading UI form controls for Nepal's provinces, districts, local levels, and wards.
              </p>

              <p className="text-xs sm:text-sm text-muted-foreground">
                Author: <strong className="text-foreground">Pratik Kattel</strong>, software developer in Nepal • Publisher on pub.dev: <code className="text-xs px-1.5 py-0.5 rounded bg-secondary text-foreground">pratikkattel.com.np</code> • License: <strong className="text-foreground">MIT</strong>
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href="https://pub.dev/packages/nepal_address"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity glow-sm"
                >
                  <Package className="w-4 h-4" />
                  nepal_address (pub.dev)
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <a
                  href="https://pub.dev/packages/nepal_address_flutter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium glass border-border hover:border-primary/50 text-foreground transition-colors"
                >
                  <Layers className="w-4 h-4 text-primary" />
                  nepal_address_flutter (pub.dev)
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <a
                  href="https://github.com/Pratik-Kattel/nepal_address"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium glass border-border hover:border-primary/50 text-foreground transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                  GitHub Monorepo
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* 2. Live Badges via Shields.io */}
          <AnimatedSection delay={0.1}>
            <div className="flex flex-wrap items-center justify-center gap-2.5 p-4 rounded-xl glass border-border/60">
              <a
                href="https://pub.dev/packages/nepal_address"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-85 transition-opacity"
              >
                <img
                  src="https://img.shields.io/pub/v/nepal_address.svg?label=nepal_address"
                  alt="pub version: nepal_address"
                  className="h-5"
                />
              </a>

              <a
                href="https://pub.dev/packages/nepal_address_flutter"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-85 transition-opacity"
              >
                <img
                  src="https://img.shields.io/pub/v/nepal_address_flutter.svg?label=nepal_address_flutter"
                  alt="pub version: nepal_address_flutter"
                  className="h-5"
                />
              </a>

              <a
                href="https://github.com/Pratik-Kattel/nepal_address/actions"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-85 transition-opacity"
              >
                <img
                  src="https://github.com/Pratik-Kattel/nepal_address/actions/workflows/ci.yml/badge.svg"
                  alt="CI workflow status"
                  className="h-5"
                />
              </a>

              <a
                href="https://github.com/Pratik-Kattel/nepal_address/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-85 transition-opacity"
              >
                <img
                  src="https://img.shields.io/badge/license-MIT-blue.svg"
                  alt="MIT License"
                  className="h-5"
                />
              </a>
            </div>
          </AnimatedSection>

          {/* 3. Screenshots (Side by side on desktop, stacked on mobile) */}
          <AnimatedSection delay={0.15}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Published on <span className="gradient-text">pub.dev</span>
                </h2>
                <span className="text-xs text-muted-foreground hidden sm:inline">
                  Click screenshot to visit package page
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Dart Package Screenshot */}
                <motion.a
                  whileHover={{ y: -3 }}
                  href="https://pub.dev/packages/nepal_address"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass gradient-border rounded-xl overflow-hidden block group focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  <div className="aspect-[1913/968] w-full overflow-hidden bg-secondary/40">
                    <img
                      src="/images/packages/pub_dev_dart.png"
                      alt="nepal_address package page on pub.dev (Pure Dart Core)"
                      width={1913}
                      height={968}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between border-t border-border/50 bg-card/60">
                    <div>
                      <h3 className="font-mono text-sm font-semibold text-foreground">
                        nepal_address
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Pure Dart core • Version 0.1.0 • Dart &gt;=3.8.0
                      </p>
                    </div>
                    <span className="text-xs text-primary font-medium flex items-center gap-1 group-hover:underline">
                      View on pub.dev <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </motion.a>

                {/* Flutter UI Package Screenshot */}
                <motion.a
                  whileHover={{ y: -3 }}
                  href="https://pub.dev/packages/nepal_address_flutter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass gradient-border rounded-xl overflow-hidden block group focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  <div className="aspect-[1917/967] w-full overflow-hidden bg-secondary/40">
                    <img
                      src="/images/packages/pub_dev_flutter.png"
                      alt="nepal_address_flutter package page on pub.dev (Flutter UI Components)"
                      width={1917}
                      height={967}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between border-t border-border/50 bg-card/60">
                    <div>
                      <h3 className="font-mono text-sm font-semibold text-foreground">
                        nepal_address_flutter
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Flutter UI • Version 0.1.0 • Dart &gt;=3.9.0 • Flutter &gt;=3.35.0
                      </p>
                    </div>
                    <span className="text-xs text-primary font-medium flex items-center gap-1 group-hover:underline">
                      View on pub.dev <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </motion.a>
              </div>
            </div>
          </AnimatedSection>

          {/* 4. Features Section */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Package <span className="gradient-text">Features</span>
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {/* nepal_address Features */}
                <div className="glass gradient-border rounded-2xl p-6 sm:p-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-mono font-bold text-sm">
                      dart
                    </div>
                    <div>
                      <h3 className="font-mono text-base sm:text-lg font-bold text-foreground">
                        nepal_address
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Pure Dart core • Zero runtime dependencies
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 pt-2 text-xs sm:text-sm text-foreground/90">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Zero Runtime Dependencies:</strong> Pure Dart implementation that runs entirely offline in any Dart or Flutter environment.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Relational Administrative Hierarchy:</strong> Hierarchical relations from Province → District → Local Level → Ward.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Bilingual Models:</strong> English and Nepali (Devanagari) names for every province, district, local level, and local level type.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Bilingual Search Engine:</strong> Search supporting English, Devanagari, and Romanized phonetic spellings, with alias matching and fuzzy tolerance.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Structured Address Formatting:</strong> <code className="text-xs px-1 py-0.5 rounded bg-secondary">SelectedAddress</code> utility for composing, formatting, and serializing addresses in English, Nepali, or bilingual styles.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Dataset Provenance & Metadata:</strong> Programmatic access to upstream data sources, release dates, and verification metrics via <code className="text-xs px-1 py-0.5 rounded bg-secondary">DataInfo</code>.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* nepal_address_flutter Features */}
                <div className="glass gradient-border rounded-2xl p-6 sm:p-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-mono font-bold text-sm">
                      ui
                    </div>
                    <div>
                      <h3 className="font-mono text-base sm:text-lg font-bold text-foreground">
                        nepal_address_flutter
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Flutter UI package • Built on nepal_address
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 pt-2 text-xs sm:text-sm text-foreground/90">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Cascading Selection:</strong> Automatically filters downstream options (Province → District → Local Level → Ward) and resets child selections when parents change without losing widget state.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Form Integration:</strong> <code className="text-xs px-1 py-0.5 rounded bg-secondary">NepalAddressFormField</code> integrates seamlessly into Flutter <code className="text-xs px-1 py-0.5 rounded bg-secondary">Form</code> widgets with automatic validation, save/reset actions, and multilingual error messages.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Standalone Dropdowns:</strong> Individual <code className="text-xs px-1 py-0.5 rounded bg-secondary">ProvinceDropdown</code>, <code className="text-xs px-1 py-0.5 rounded bg-secondary">DistrictDropdown</code>, <code className="text-xs px-1 py-0.5 rounded bg-secondary">LocalLevelDropdown</code>, and <code className="text-xs px-1 py-0.5 rounded bg-secondary">WardDropdown</code> widgets for customized layouts.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Bilingual & Multilingual:</strong> Supports English (<code className="text-xs px-1 py-0.5 rounded bg-secondary">english</code>), Nepali (<code className="text-xs px-1 py-0.5 rounded bg-secondary">nepali</code>), and Bilingual (<code className="text-xs px-1 py-0.5 rounded bg-secondary">bilingual</code> — <code className="text-xs px-1 py-0.5 rounded bg-secondary">English / नेपाली</code>) label displays.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Flexible Visibility:</strong> Hide or show individual administrative levels with deterministic fallback rules.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Accessible & Customizable:</strong> Built on <code className="text-xs px-1 py-0.5 rounded bg-secondary">DropdownButtonFormField</code> with stable item keys, accessibility semantics labels, and full <code className="text-xs px-1 py-0.5 rounded bg-secondary">InputDecoration</code> theming.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* 5. Installation Section */}
          <AnimatedSection delay={0.25}>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Terminal className="w-5 h-5 text-primary" />
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Installation & <span className="gradient-text">Setup</span>
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Dart / Server / CLI (Core lookups & search)
                  </p>
                  <CodeBlock code={installDart} language="bash" title="terminal" />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Flutter Apps (Pickers, dropdowns & form fields)
                  </p>
                  <CodeBlock code={installFlutter} language="bash" title="terminal" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5 pt-2">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    pubspec.yaml dependencies
                  </p>
                  <CodeBlock code={pubspecYaml} language="yaml" title="pubspec.yaml" />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Import statements
                  </p>
                  <CodeBlock code={importDart} language="dart" title="lib/main.dart" />
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* 6. Quick Usage Section */}
          <AnimatedSection delay={0.3}>
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Quick <span className="gradient-text">Usage Examples</span>
              </h2>

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-foreground">
                      1. Pure Dart: Data Queries, Bilingual Search & Formatting
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground">nepal_address</span>
                  </div>
                  <CodeBlock code={dartUsageCode} language="dart" title="example/main.dart" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-foreground">
                      2. Flutter: Cascading FormField & AddressPicker
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground">nepal_address_flutter</span>
                  </div>
                  <CodeBlock code={flutterUsageCode} language="dart" title="example/lib/main.dart" />
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* 7. Tech and Quality Specifications */}
          <AnimatedSection delay={0.35}>
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Tech Stack & <span className="gradient-text">Engineering Standards</span>
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="glass gradient-border rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Zero Runtime Dependencies</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Core package has 0 third-party runtime package dependencies. Pure Dart implementation ensuring fast compilation and minimal bundle size.
                  </p>
                </div>

                <div className="glass gradient-border rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <GitBranch className="w-4 h-4" />
                    <span>SDK Compatibility</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">nepal_address:</strong> Dart &gt;=3.8.0 &lt;4.0.0<br />
                    <strong className="text-foreground">nepal_address_flutter:</strong> Dart &gt;=3.9.0, Flutter &gt;=3.35.0
                  </p>
                </div>

                <div className="glass gradient-border rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <Terminal className="w-4 h-4" />
                    <span>GitHub Actions CI</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Continuous integration tested across minimum SDKs (Dart 3.8.0, Flutter 3.35.0) and latest stable channels, including automated code formatting checks.
                  </p>
                </div>

                <div className="glass gradient-border rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Offline-First Embedded DB</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Pre-compiled static data tables embedded directly in Dart code. Works 100% offline with zero network requests or local database daemons.
                  </p>
                </div>

                <div className="glass gradient-border rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <Layers className="w-4 h-4" />
                    <span>Automated Test Coverage</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Comprehensive unit and widget tests covering data integrity, search ranking order, phonetic matching, and cascading dropdown state resets.
                  </p>
                </div>

                <div className="glass gradient-border rounded-xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <FileText className="w-4 h-4" />
                    <span>Verified Publisher</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Published on pub.dev under the publisher domain <strong className="text-foreground">pratikkattel.com.np</strong> with standard semantic versioning (0.1.0).
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* 8. Data Provenance & Limitations */}
          <AnimatedSection delay={0.4}>
            <div className="glass gradient-border rounded-2xl p-6 sm:p-8 space-y-4 border-amber-500/20 bg-amber-500/[0.02]">
              <div className="flex items-center gap-2.5 text-amber-400 font-bold text-base">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>Dataset Provenance & Known Limitations</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                <p>
                  This dataset is compiled and cross-checked from three open MIT-licensed sources:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  <li><code className="text-xs px-1 py-0.5 rounded bg-secondary text-foreground">sagautam5/local-states-nepal</code> (primary source)</li>
                  <li><code className="text-xs px-1 py-0.5 rounded bg-secondary text-foreground">younginnovations/nepal-locallevel-map</code> (secondary source)</li>
                  <li><code className="text-xs px-1 py-0.5 rounded bg-secondary text-foreground">bedbyaspokhrel/nepal-geo-data</code> (tertiary source)</li>
                </ul>

                <p>
                  <strong className="text-foreground">Important:</strong> This package is <strong>not an official government dataset</strong>, nor is it endorsed by the Government of Nepal or the Ministry of Federal Affairs and General Administration (MoFAGA).
                </p>

                <p className="text-muted-foreground">
                  A total of <strong className="text-foreground">12 known source conflicts</strong> in ward counts or municipality classifications could not be reconciled definitively and are cataloged as unverified in the codebase. Spatial boundary polygons, GeoJSON shapes, and centroid coordinates are deliberately excluded to maintain a zero-dependency lightweight pure Dart library.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="https://github.com/Pratik-Kattel/nepal_address/blob/main/VERIFICATION.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    Read VERIFICATION.md (Audit Report) <ExternalLink className="w-3 h-3" />
                  </a>
                  <span className="text-muted-foreground">•</span>
                  <a
                    href="https://github.com/Pratik-Kattel/nepal_address/blob/main/THIRD_PARTY_NOTICES.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    Read THIRD_PARTY_NOTICES.md (Upstream Licenses) <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* 9. Links & Resources */}
          <AnimatedSection delay={0.45}>
            <div className="glass gradient-border rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                Repository Links & <span className="gradient-text">Resources</span>
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <a
                  href="https://pub.dev/packages/nepal_address"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-colors block group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      nepal_address
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">pub.dev package page for Pure Dart core</p>
                </a>

                <a
                  href="https://pub.dev/packages/nepal_address_flutter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-colors block group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      nepal_address_flutter
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">pub.dev package page for Flutter UI</p>
                </a>

                <a
                  href="https://github.com/Pratik-Kattel/nepal_address"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-colors block group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      GitHub Monorepo
                    </span>
                    <FaGithub className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Source code, tests, tools & documentation</p>
                </a>

                <a
                  href="https://github.com/Pratik-Kattel/nepal_address/blob/main/nepal_address/CHANGELOG.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-colors block group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      Core Changelog
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Version history for nepal_address</p>
                </a>

                <a
                  href="https://github.com/Pratik-Kattel/nepal_address/blob/main/nepal_address_flutter/CHANGELOG.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-colors block group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      Flutter Changelog
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Version history for nepal_address_flutter</p>
                </a>

                <a
                  href="https://github.com/Pratik-Kattel/nepal_address/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-colors block group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      Issue Tracker
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Bug reports, feature requests & data aliases</p>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
