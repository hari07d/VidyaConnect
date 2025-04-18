# Translation Guide for Temple Management System

This guide outlines how to handle translations across the application to ensure consistency and automatic updates when text changes.

## Core Principles

1. **All user-facing text must be translatable** - Never use hardcoded strings in components
2. **Use the TranslatedText component** - This component handles translations automatically
3. **Follow the naming convention** - Organize keys in a logical way to avoid duplicates
4. **Provide default text** - Always include defaultText for when translations are missing
5. **Use translation keys instead of full text** - This makes it easier to update text later

## How to Add Translatable Text

### Basic Text

```jsx
<TranslatedText 
  textKey="keyName" 
  defaultText="Default English Text" 
/>
```

### Text with Formatting 

```jsx
<TranslatedText 
  textKey="keyName" 
  defaultText="Default English Text"
  as="h1" // Can be h1, h2, h3, p, div, or span (default)
  className="text-lg font-bold" // Add any Tailwind classes
/>
```

### Text in JavaScript Logic

```jsx
const { t } = useTranslation();
const translatedText = t('keyName');
```

## Naming Convention for Translation Keys

- Use camelCase for all keys
- Group related keys with common prefixes
- Use descriptive names that indicate the purpose

Examples:
- `navbar.home` - For navigation items
- `buttons.submit` - For button labels
- `errors.required` - For error messages
- `sections.heroTitle` - For section headings

## Dynamic Content with Translations

For content with dynamic values (user data, dates, etc), use placeholder tokens in translations:

```jsx
// In translations object:
"welcomeMessage": "Welcome, {name}! Your last visit was on {date}."

// In component:
const { t } = useTranslation();
const formattedMessage = t('welcomeMessage')
  .replace('{name}', user.name)
  .replace('{date}', formatDate(user.lastVisit));
```

## Adding New Languages

When adding support for a new language:

1. Add the language code to the `Language` type in `use-language.ts`
2. Add the language label to `languageLabels` in `use-language.ts`
3. Add translations for the new language in the `translations` object

## Testing Translations

Use the Translation Test Page to verify translations:
- Navigate to `/translation-test` to see all translated elements
- Toggle between languages to verify all translations appear correctly

## Best Practices

1. **Keep translations concise** - Longer texts can break layouts
2. **Consider text expansion** - Some languages need more space than English
3. **Use semantic keys** - Keys should reflect the purpose, not the content
4. **Document special cases** - Note any context-specific translations
5. **Update all languages** - When adding new keys, add translations for all supported languages

Following these guidelines will ensure that:
- All text can be easily updated across the application
- New languages can be added with minimal effort
- The user experience is consistent regardless of language