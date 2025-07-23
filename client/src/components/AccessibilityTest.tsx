import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import LanguageSelector from "./LanguageSelector";
import { Accessibility, Check, X, Info } from "lucide-react";

const AccessibilityTest = () => {
  const [testResults, setTestResults] = useState<Record<string, boolean>>({});

  const runAccessibilityTest = (testName: string, testFn: () => boolean) => {
    const result = testFn();
    setTestResults(prev => ({ ...prev, [testName]: result }));
    return result;
  };

  const tests = [
    {
      name: "ARIA Labels Present",
      description: "Check if language selector has proper ARIA labels",
      test: () => {
        const selector = document.querySelector('[aria-label*="Current language"]');
        return !!selector;
      }
    },
    {
      name: "Keyboard Navigation",
      description: "Check if language selector is keyboard accessible",
      test: () => {
        const trigger = document.querySelector('[aria-haspopup="menu"]');
        return !!trigger && trigger.getAttribute('tabindex') !== '-1';
      }
    },
    {
      name: "Screen Reader Announcements",
      description: "Check if live regions exist for announcements",
      test: () => {
        const liveRegion = document.querySelector('[aria-live="polite"]');
        return !!liveRegion;
      }
    },
    {
      name: "Focus Management",
      description: "Check if focus styles are properly defined",
      test: () => {
        const focusableElement = document.querySelector('[class*="focus:ring"]');
        return !!focusableElement;
      }
    },
    {
      name: "Role Attributes",
      description: "Check if proper roles are assigned",
      test: () => {
        const menuItems = document.querySelectorAll('[role="menuitemradio"]');
        return menuItems.length > 0;
      }
    },
    {
      name: "Language Attributes",
      description: "Check if lang attributes are properly set",
      test: () => {
        const langElements = document.querySelectorAll('[lang]');
        return langElements.length > 0;
      }
    }
  ];

  const runAllTests = () => {
    tests.forEach(test => {
      runAccessibilityTest(test.name, test.test);
    });
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Accessibility className="h-5 w-5" />
          Language Selector Accessibility Test
        </CardTitle>
        <CardDescription>
          Test and verify accessibility features of the language selector component
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Language Selector Demo */}
        <div className="p-4 border rounded-lg bg-muted/50">
          <h3 className="text-sm font-medium mb-3">Component Under Test</h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Language Selector:</span>
            <LanguageSelector />
          </div>
        </div>

        <Separator />

        {/* Test Controls */}
        <div className="flex items-center gap-4">
          <Button onClick={runAllTests} className="flex items-center gap-2">
            <Check className="h-4 w-4" />
            Run All Tests
          </Button>
          <Badge variant="outline" className="text-xs">
            {Object.keys(testResults).length} / {tests.length} tests run
          </Badge>
        </div>

        {/* Test Results */}
        <div className="grid gap-3">
          {tests.map((test, index) => {
            const result = testResults[test.name];
            const hasRun = test.name in testResults;
            
            return (
              <div
                key={index}
                className={`flex items-start gap-3 p-3 rounded-lg border ${
                  hasRun
                    ? result
                      ? 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800'
                      : 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800'
                    : 'bg-gray-50 border-gray-200 dark:bg-gray-950/20 dark:border-gray-800'
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {hasRun ? (
                    result ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <X className="h-4 w-4 text-red-600" />
                    )
                  ) : (
                    <Info className="h-4 w-4 text-gray-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium">{test.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{test.description}</p>
                  {hasRun && (
                    <Badge
                      variant={result ? "default" : "destructive"}
                      className="mt-2 text-xs"
                    >
                      {result ? "PASS" : "FAIL"}
                    </Badge>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => runAccessibilityTest(test.name, test.test)}
                  className="text-xs h-7"
                >
                  Test
                </Button>
              </div>
            );
          })}
        </div>

        <Separator />

        {/* Accessibility Features Summary */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Implemented Accessibility Features</h3>
          <div className="grid md:grid-cols-2 gap-3 text-xs">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-600" />
                <span>ARIA labels and descriptions</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-600" />
                <span>Keyboard navigation support</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-600" />
                <span>Screen reader announcements</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-600" />
                <span>Focus management</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-600" />
                <span>High contrast support</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-600" />
                <span>Language attribute support</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-600" />
                <span>Role-based navigation</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-600" />
                <span>Text direction support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Keyboard Instructions */}
        <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
            Keyboard Navigation Instructions
          </h4>
          <div className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
            <p>• Press <kbd className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900 rounded">Tab</kbd> to focus the language selector</p>
            <p>• Press <kbd className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900 rounded">Enter</kbd> or <kbd className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900 rounded">Space</kbd> to open the menu</p>
            <p>• Use <kbd className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900 rounded">Arrow keys</kbd> to navigate options</p>
            <p>• Press <kbd className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900 rounded">Enter</kbd> to select a language</p>
            <p>• Press <kbd className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900 rounded">Escape</kbd> to close the menu</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AccessibilityTest;