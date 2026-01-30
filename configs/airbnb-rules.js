/*
 * Copyright (c) 2017 American Express Travel Related Services Company, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License. You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under the License
 * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
 * or implied. See the License for the specific language governing permissions and limitations under
 * the License.
 */

/**
 * Rules ported from eslint-config-airbnb which does not support ESLint 9/10.
 * These rules preserve the behavior users expect from the previous eslint-config-amex versions.
 *
 * Organized by category following Airbnb's structure:
 * - Best Practices
 * - Variables
 * - ES6+
 * - Errors (mostly covered by @eslint/js recommended)
 * - Import rules
 * - React rules
 */

// Restricted globals from Airbnb - prevents usage of confusing browser globals
const confusingBrowserGlobals = [
  'addEventListener',
  'blur',
  'close',
  'closed',
  'confirm',
  'defaultStatus',
  'defaultstatus',
  'event',
  'external',
  'find',
  'focus',
  'frameElement',
  'frames',
  'history',
  'innerHeight',
  'innerWidth',
  'length',
  'location',
  'locationbar',
  'menubar',
  'moveBy',
  'moveTo',
  'name',
  'onblur',
  'onerror',
  'onfocus',
  'onload',
  'onresize',
  'onunload',
  'open',
  'opener',
  'opera',
  'outerHeight',
  'outerWidth',
  'pageXOffset',
  'pageYOffset',
  'parent',
  'print',
  'removeEventListener',
  'resizeBy',
  'resizeTo',
  'screen',
  'screenLeft',
  'screenTop',
  'screenX',
  'screenY',
  'scroll',
  'scrollbars',
  'scrollBy',
  'scrollTo',
  'scrollX',
  'scrollY',
  'self',
  'status',
  'statusbar',
  'stop',
  'toolbar',
  'top',
];

/**
 * Best Practices rules from Airbnb
 * https://github.com/airbnb/javascript/blob/main/packages/eslint-config-airbnb-base/rules/best-practices.js
 */
const bestPractices = {
  // enforces return statements in callbacks of array's methods
  'array-callback-return': ['error', { allowImplicit: true }],

  // treat var statements as if they were block scoped
  'block-scoped-var': 'error',

  // require return statements to either always or never specify values
  'consistent-return': 'error',

  // specify curly brace conventions for all control statements
  curly: ['error', 'multi-line'],

  // require default case in switch statements
  'default-case': ['error', { commentPattern: '^no default$' }],

  // enforce default clauses in switch statements to be last
  'default-case-last': 'error',

  // enforce default parameters to be last
  'default-param-last': 'error',

  // encourages use of dot notation whenever possible
  'dot-notation': ['error', { allowKeywords: true }],

  // require the use of === and !==
  eqeqeq: ['error', 'always', { null: 'ignore' }],

  // require grouped accessor pairs in object literals and classes
  'grouped-accessor-pairs': 'error',

  // make sure for-in loops have an if statement
  'guard-for-in': 'error',

  // enforce a maximum number of classes per file
  'max-classes-per-file': ['error', 1],

  // disallow the use of alert, confirm, and prompt
  'no-alert': 'warn',

  // disallow use of arguments.caller or arguments.callee
  'no-caller': 'error',

  // disallow lexical declarations in case/default clauses
  'no-case-declarations': 'error',

  // disallow returning value in constructor
  'no-constructor-return': 'error',

  // disallow else after a return in an if
  'no-else-return': ['error', { allowElseIf: false }],

  // disallow empty functions, except for standalone funcs/arrows
  'no-empty-function': ['error', {
    allow: [
      'arrowFunctions',
      'functions',
      'methods',
    ],
  }],

  // disallow empty static blocks
  'no-empty-static-block': 'error',

  // disallow use of eval()
  'no-eval': 'error',

  // disallow adding to native types
  'no-extend-native': 'error',

  // disallow unnecessary function binding
  'no-extra-bind': 'error',

  // disallow Unnecessary Labels
  'no-extra-label': 'error',

  // disallow fallthrough of case statements
  'no-fallthrough': 'error',

  // disallow reassignments of native objects or read-only globals
  'no-global-assign': ['error', { exceptions: [] }],

  // disallow implicit type conversions
  'no-implicit-coercion': ['off', {
    boolean: false,
    number: true,
    string: true,
    allow: [],
  }],

  // disallow var and named functions in global scope
  'no-implicit-globals': 'off',

  // disallow use of eval()-like methods
  'no-implied-eval': 'error',

  // disallow this keywords outside of classes or class-like objects
  'no-invalid-this': 'off',

  // disallow usage of __iterator__ property
  'no-iterator': 'error',

  // disallow use of labels for anything other than loops and switches
  'no-labels': ['error', { allowLoop: false, allowSwitch: false }],

  // disallow unnecessary nested blocks
  'no-lone-blocks': 'error',

  // disallow creation of functions within loops
  'no-loop-func': 'error',

  // disallow use of multiline strings
  'no-multi-str': 'error',

  // disallow use of new operator when not part of the assignment or comparison
  'no-new': 'error',

  // disallow use of new operator for Function object
  'no-new-func': 'error',

  // disallows creating new instances of String, Number, and Boolean
  'no-new-wrappers': 'error',

  // Disallow \8 and \9 escape sequences in string literals
  'no-nonoctal-decimal-escape': 'error',

  // disallow use of (old style) octal literals
  'no-octal': 'error',

  // disallow use of octal escape sequences in string literals
  'no-octal-escape': 'error',

  // disallow reassignment of function parameters
  'no-param-reassign': ['error', {
    props: true,
    ignorePropertyModificationsFor: [
      'acc', // for reduce accumulators
      'accumulator', // for reduce accumulators
      'e', // for e.returnvalue
      'ctx', // for Koa routing
      'context', // for Koa routing
      'req', // for Express requests
      'request', // for Express requests
      'res', // for Express responses
      'response', // for Express responses
      '$scope', // for Angular 1 scopes
      'staticContext', // for ReactRouter context
    ],
  }],

  // disallow usage of __proto__ property
  'no-proto': 'error',

  // disallow declaring the same variable more than once
  'no-redeclare': 'error',

  // disallow certain object properties
  'no-restricted-properties': ['error', {
    object: 'arguments',
    property: 'callee',
    message: 'arguments.callee is deprecated',
  }, {
    object: 'global',
    property: 'isFinite',
    message: 'Please use Number.isFinite instead',
  }, {
    object: 'self',
    property: 'isFinite',
    message: 'Please use Number.isFinite instead',
  }, {
    object: 'window',
    property: 'isFinite',
    message: 'Please use Number.isFinite instead',
  }, {
    object: 'global',
    property: 'isNaN',
    message: 'Please use Number.isNaN instead',
  }, {
    object: 'self',
    property: 'isNaN',
    message: 'Please use Number.isNaN instead',
  }, {
    object: 'window',
    property: 'isNaN',
    message: 'Please use Number.isNaN instead',
  }, {
    property: '__defineGetter__',
    message: 'Please use Object.defineProperty instead.',
  }, {
    property: '__defineSetter__',
    message: 'Please use Object.defineProperty instead.',
  }, {
    object: 'Math',
    property: 'pow',
    message: 'Use the exponentiation operator (**) instead.',
  }],

  // disallow use of assignment in return statement
  'no-return-assign': ['error', 'always'],

  // disallow use of `javascript:` urls
  'no-script-url': 'error',

  // disallow self assignment
  'no-self-assign': ['error', {
    props: true,
  }],

  // disallow comparisons where both sides are exactly the same
  'no-self-compare': 'error',

  // disallow use of comma operator
  'no-sequences': 'error',

  // restrict what can be thrown as an exception
  'no-throw-literal': 'error',

  // disallow unmodified conditions of loops
  'no-unmodified-loop-condition': 'off',

  // disallow usage of expressions in statement position
  'no-unused-expressions': ['error', {
    allowShortCircuit: false,
    allowTernary: false,
    allowTaggedTemplates: false,
  }],

  // disallow unused labels
  'no-unused-labels': 'error',

  // disallow unnecessary .call() and .apply()
  'no-useless-call': 'off',

  // disallow useless string concatenation
  'no-useless-concat': 'error',

  // disallow unnecessary string escaping
  'no-useless-escape': 'error',

  // disallow redundant return; keywords
  'no-useless-return': 'error',

  // disallow use of void operator
  'no-void': 'error',

  // disallow use of the with statement
  'no-with': 'error',

  // require using Error objects as Promise rejection reasons
  'prefer-promise-reject-errors': ['error', { allowEmptyReject: true }],

  // require use of the second argument for parseInt()
  radix: 'error',

  // require await in async function (off since it's common to have async without await)
  'require-await': 'off',

  // require regex literals to be wrapped
  'require-unicode-regexp': 'off',

  // requires to declare all vars on top of their containing scope
  'vars-on-top': 'error',

  // require immediate function invocation to be wrapped in parentheses
  'wrap-iife': ['error', 'outside', { functionPrototypeMethods: false }],

  // require or disallow Yoda conditions
  yoda: 'error',
};

/**
 * Variables rules from Airbnb
 * https://github.com/airbnb/javascript/blob/main/packages/eslint-config-airbnb-base/rules/variables.js
 */
const variables = {
  // disallow deletion of variables
  'no-delete-var': 'error',

  // disallow labels that share a name with a variable
  'no-label-var': 'error',

  // disallow specific globals
  'no-restricted-globals': ['error', {
    name: 'isFinite',
    message: 'Use Number.isFinite instead https://github.com/airbnb/javascript#standard-library--isfinite',
  }, {
    name: 'isNaN',
    message: 'Use Number.isNaN instead https://github.com/airbnb/javascript#standard-library--isnan',
  }, ...confusingBrowserGlobals.map((g) => ({
    name: g,
    message: `Use window.${g} instead. https://github.com/airbnb/javascript#standard-library--isnan`,
  }))],

  // disallow declaration of variables already declared in the outer scope
  'no-shadow': 'error',

  // disallow shadowing of names such as arguments
  'no-shadow-restricted-names': 'error',

  // disallow use of undeclared variables unless mentioned in /*global */ block
  'no-undef': 'error',

  // disallow use of undefined when initializing variables
  'no-undef-init': 'error',

  // disallow use of undefined variable
  'no-undefined': 'off',

  // disallow declaration of variables that are not used in the code
  'no-unused-vars': ['error', { vars: 'all', args: 'after-used', ignoreRestSiblings: true }],

  // disallow use of variables before they are defined
  'no-use-before-define': ['error', { functions: true, classes: true, variables: true }],
};

/**
 * ES6+ rules from Airbnb
 * https://github.com/airbnb/javascript/blob/main/packages/eslint-config-airbnb-base/rules/es6.js
 */
const es6 = {
  // require braces around arrow function bodies
  'arrow-body-style': ['error', 'as-needed', {
    requireReturnForObjectLiteral: false,
  }],

  // verify super() callings in constructors
  'constructor-super': 'error',

  // disallow modifying variables of class declarations
  'no-class-assign': 'error',

  // disallow modifying variables that are declared using const
  'no-const-assign': 'error',

  // disallow duplicate class members
  'no-dupe-class-members': 'error',

  // disallow importing from the same path more than once (replaced by import-x/no-duplicates)
  'no-duplicate-imports': 'off',

  // disallow symbol constructor
  'no-new-native-nonconstructor': 'error',

  // disallow to use this/super before super() calling in constructors
  'no-this-before-super': 'error',

  // disallow useless computed property keys
  'no-useless-computed-key': 'error',

  // disallow unnecessary constructor
  'no-useless-constructor': 'error',

  // disallow renaming import, export, and destructured assignments to the same name
  'no-useless-rename': ['error', {
    ignoreDestructuring: false,
    ignoreImport: false,
    ignoreExport: false,
  }],

  // require let or const instead of var
  'no-var': 'error',

  // require method and property shorthand syntax for object literals
  'object-shorthand': ['error', 'always', {
    ignoreConstructors: false,
    avoidQuotes: true,
  }],

  // suggest using arrow functions as callbacks
  'prefer-arrow-callback': ['error', {
    allowNamedFunctions: false,
    allowUnboundThis: true,
  }],

  // suggest using of const declaration for variables that are never modified after declared
  'prefer-const': ['error', {
    destructuring: 'any',
    ignoreReadBeforeAssign: true,
  }],

  // prefer destructuring from arrays and objects
  'prefer-destructuring': ['error', {
    VariableDeclarator: {
      array: false,
      object: true,
    },
    AssignmentExpression: {
      array: true,
      object: false,
    },
  }, {
    enforceForRenamedProperties: false,
  }],

  // disallow parseInt() in favor of binary, octal, and hexadecimal literals
  'prefer-numeric-literals': 'error',

  // suggest using the rest parameters instead of arguments
  'prefer-rest-params': 'error',

  // suggest using the spread syntax instead of .apply()
  'prefer-spread': 'error',

  // suggest using template literals instead of string concatenation
  'prefer-template': 'error',

  // disallow generator functions that do not have yield
  'require-yield': 'error',

  // require a Symbol description
  'symbol-description': 'error',
};

/**
 * Error rules (most covered by @eslint/js recommended, these are additional/overrides)
 */
const errors = {
  // disallow assignment in conditional expressions
  'no-cond-assign': ['error', 'always'],

  // disallow use of console
  'no-console': 'warn',

  // disallow use of constant expressions in conditions
  'no-constant-condition': 'warn',

  // disallow use of debugger
  'no-debugger': 'error',

  // disallow duplicate arguments in functions
  'no-dupe-args': 'error',

  // disallow duplicate keys when creating object literals
  'no-dupe-keys': 'error',

  // disallow a duplicate case label
  'no-duplicate-case': 'error',

  // disallow empty statements
  'no-empty': 'error',

  // disallow the use of empty character classes in regular expressions
  'no-empty-character-class': 'error',

  // disallow assigning to the exception in a catch block
  'no-ex-assign': 'error',

  // disallow overwriting functions written as function declarations
  'no-func-assign': 'error',

  // disallow function or variable declarations in nested blocks
  'no-inner-declarations': 'error',

  // disallow invalid regular expression strings in the RegExp constructor
  'no-invalid-regexp': 'error',

  // disallow irregular whitespace outside of strings and comments
  'no-irregular-whitespace': 'error',

  // disallow the use of object properties of the global object (Math and JSON) as functions
  'no-obj-calls': 'error',

  // Disallow returning values from Promise executor functions
  'no-promise-executor-return': 'error',

  // disallow use of Object.prototypes builtins directly
  'no-prototype-builtins': 'error',

  // disallow multiple spaces in a regular expression literal
  'no-regex-spaces': 'error',

  // disallow sparse arrays
  'no-sparse-arrays': 'error',

  // Disallow template literal placeholder syntax in regular strings
  'no-template-curly-in-string': 'error',

  // disallow unreachable statements after a return, throw, continue, or break statement
  'no-unreachable': 'error',

  // disallow return/throw/break/continue inside finally blocks
  'no-unsafe-finally': 'error',

  // disallow negating the left operand of relational operators
  'no-unsafe-negation': 'error',

  // Disallow useless backreferences in regular expressions
  'no-useless-backreference': 'error',

  // disallow comparisons with the value NaN
  'use-isnan': 'error',

  // ensure that the results of typeof are compared against a valid string
  'valid-typeof': ['error', { requireStringLiterals: true }],
};

/**
 * React rules from Airbnb
 * https://github.com/airbnb/javascript/blob/main/packages/eslint-config-airbnb/rules/react.js
 */
const react = {
  // Enforces consistent naming for boolean props
  'react/boolean-prop-naming': ['off', {
    propTypeNames: ['bool', 'mutuallyExclusiveTrueProps'],
    rule: '^(is|has)[A-Z]([A-Za-z0-9]?)+',
  }],

  // Prevent missing displayName in a React component definition
  'react/display-name': ['off', { ignoreTranspilerName: false }],

  // Forbid certain props on DOM Nodes
  'react/forbid-dom-props': ['off', { forbid: [] }],

  // Forbid certain propTypes
  'react/forbid-prop-types': ['error', {
    forbid: ['any', 'array', 'object'],
    checkContextTypes: true,
    checkChildContextTypes: true,
  }],

  // Enforce a specific function type for function components
  'react/function-component-definition': ['off'],

  // Reports when this.state is accessed within setState
  'react/no-access-state-in-setstate': 'error',

  // Prevent usage of Array index in keys
  'react/no-array-index-key': 'error',

  // Prevent passing of children as props
  'react/no-children-prop': 'error',

  // Prevent usage of dangerous JSX props
  'react/no-danger': 'warn',

  // Prevent problem with children and props.dangerouslySetInnerHTML
  'react/no-danger-with-children': 'error',

  // Prevent usage of deprecated methods
  'react/no-deprecated': 'error',

  // Prevent usage of setState in componentDidMount
  'react/no-did-mount-set-state': 'off',

  // Prevent usage of setState in componentDidUpdate
  'react/no-did-update-set-state': 'error',

  // Prevent direct mutation of this.state
  'react/no-direct-mutation-state': 'off',

  // Prevent usage of findDOMNode
  'react/no-find-dom-node': 'error',

  // Prevent usage of isMounted
  'react/no-is-mounted': 'error',

  // Prevent multiple component definition per file
  'react/no-multi-comp': 'off',

  // Prevent usage of shouldComponentUpdate when extending React.PureComponent
  'react/no-redundant-should-component-update': 'error',

  // Prevent usage of the return value of React.render
  'react/no-render-return-value': 'error',

  // Prevent usage of setState
  'react/no-set-state': 'off',

  // Prevent using string references
  'react/no-string-refs': 'error',

  // Prevent this from being used in stateless functional components
  'react/no-this-in-sfc': 'error',

  // Prevents common casing typos
  'react/no-typos': 'error',

  // Prevent invalid characters from appearing in markup
  'react/no-unescaped-entities': 'error',

  // Prevent usage of unknown DOM property
  'react/no-unknown-property': 'error',

  // Prevent usage of unsafe lifecycle methods
  'react/no-unsafe': 'off',

  // Prevent definitions of unused propTypes
  'react/no-unused-prop-types': ['error', {
    customValidators: [],
    skipShapeProps: true,
  }],

  // Prevent definitions of unused state
  'react/no-unused-state': 'error',

  // Prevent usage of setState in componentWillUpdate
  'react/no-will-update-set-state': 'error',

  // Require ES6 class declarations over React.createClass
  'react/prefer-es6-class': ['error', 'always'],

  // Require stateless functions when not using lifecycle methods, setState or ref
  'react/prefer-stateless-function': ['error', { ignorePureComponents: true }],

  // Prevent missing props validation in a React component definition
  'react/prop-types': ['error', {
    ignore: [],
    customValidators: [],
    skipUndeclared: false,
  }],

  // Prevent missing React when using JSX
  'react/react-in-jsx-scope': 'off', // Not needed with new JSX transform

  // Require render() methods to return something
  'react/require-render-return': 'error',

  // Prevent extra closing tags for components without children
  'react/self-closing-comp': 'error',

  // Enforce state initialization style
  'react/state-in-constructor': ['error', 'always'],

  // Enforce style prop value is an object
  'react/style-prop-object': 'error',

  // Prevent passing of children to void DOM elements
  'react/void-dom-elements-no-children': 'error',
};

/**
 * React JSX rules from Airbnb
 */
const reactJsx = {
  // Enforce boolean attributes notation in JSX
  'react/jsx-boolean-value': ['error', 'never', { always: [] }],

  // Validate closing bracket location in JSX
  'react/jsx-closing-bracket-location': ['error', 'line-aligned'],

  // Validate closing tag location for multiline JSX
  'react/jsx-closing-tag-location': 'error',

  // Disallow unnecessary JSX expressions when literals alone are sufficient
  'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],

  // Prevent React to be marked as unused
  'react/jsx-uses-react': 'error',

  // Prevent variables used in JSX to be marked as unused
  'react/jsx-uses-vars': 'error',

  // Prevent usage of .bind() in JSX props
  'react/jsx-no-bind': ['error', {
    ignoreRefs: true,
    allowArrowFunctions: true,
    allowFunctions: false,
    allowBind: false,
    ignoreDOMComponents: true,
  }],

  // Prevent duplicate props in JSX
  'react/jsx-no-duplicate-props': ['error', { ignoreCase: true }],

  // Disallow undeclared variables in JSX
  'react/jsx-no-undef': 'error',

  // Enforce PascalCase for user-defined JSX components
  'react/jsx-pascal-case': ['error', {
    allowAllCaps: true,
    ignore: [],
  }],

  // Disallow target="_blank" attribute without rel="noreferrer"
  'react/jsx-no-target-blank': ['error', { enforceDynamicLinks: 'always' }],

  // Prevent usage of javascript: URLs
  'react/jsx-no-script-url': ['error', []],

  // Disallow unnecessary fragments
  'react/jsx-no-useless-fragment': 'error',

  // Limit maximum of props on a single line in JSX
  'react/jsx-max-props-per-line': ['error', { maximum: 1, when: 'multiline' }],

  // Require that the first prop in a JSX element be on a new line when the element is multiline
  'react/jsx-first-prop-new-line': ['error', 'multiline-multiprop'],

  // Enforce spacing before closing bracket in JSX
  'react/jsx-tag-spacing': ['error', {
    closingSlash: 'never',
    beforeSelfClosing: 'always',
    afterOpening: 'never',
    beforeClosing: 'never',
  }],

  // Disallow JSX props spreading
  'react/jsx-props-no-spreading': ['error', {
    html: 'enforce',
    custom: 'enforce',
    exceptions: [],
  }],

  // Enforce shorthand or standard form for React fragments
  'react/jsx-fragments': ['error', 'syntax'],

  // Enforce linebreaks in curly braces in JSX attributes and expressions
  'react/jsx-curly-newline': ['error', {
    multiline: 'consistent',
    singleline: 'consistent',
  }],

  // Enforce a new line after jsx elements and expressions
  'react/jsx-newline': 'off',

  // Prevent missing key prop
  'react/jsx-key': 'error',

  // Prevent comments from being inserted as text nodes
  'react/jsx-no-comment-textnodes': 'error',
};

/**
 * Accessibility rules (from jsx-a11y via Airbnb)
 */
const a11y = {
  // Enforce that all elements that require alternative text have meaningful information
  'jsx-a11y/alt-text': ['error', {
    elements: ['img', 'object', 'area', 'input[type="image"]'],
    img: [],
    object: [],
    area: [],
    'input[type="image"]': [],
  }],

  // Enforce that anchors have content
  'jsx-a11y/anchor-has-content': ['error', { components: [] }],

  // Ensure the autocomplete attribute is correct and suitable
  'jsx-a11y/autocomplete-valid': ['off', {
    inputComponents: [],
  }],

  // Enforce that elements with ARIA roles have all required attributes
  'jsx-a11y/role-has-required-aria-props': 'error',

  // Enforce that elements with explicit or implicit roles have proper children
  'jsx-a11y/role-supports-aria-props': 'error',

  // Enforce tabIndex value is not greater than zero
  'jsx-a11y/tabindex-no-positive': 'error',

  // Ensure iframe elements have a unique title
  'jsx-a11y/iframe-has-title': 'error',

  // Prevent img alt text from containing redundant words
  'jsx-a11y/img-redundant-alt': 'error',

  // Enforces that <audio> and <video> elements must have a <track> for captions
  'jsx-a11y/media-has-caption': ['error', {
    audio: [],
    video: [],
    track: [],
  }],

  // Enforce that onMouseOver/onMouseOut are accompanied by onFocus/onBlur
  'jsx-a11y/mouse-events-have-key-events': 'error',

  // Prevent use of `accessKey`
  'jsx-a11y/no-access-key': 'error',

  // Interactive elements should not be assigned non-interactive roles
  'jsx-a11y/no-interactive-element-to-noninteractive-role': ['error', {
    tr: ['none', 'presentation'],
  }],

  // Non-interactive elements should not be assigned mouse or keyboard event listeners
  'jsx-a11y/no-noninteractive-element-interactions': ['error', {
    handlers: [
      'onClick',
      'onMouseDown',
      'onMouseUp',
      'onKeyPress',
      'onKeyDown',
      'onKeyUp',
    ],
  }],

  // Non-interactive elements should not be assigned interactive roles
  'jsx-a11y/no-noninteractive-element-to-interactive-role': ['error', {
    ul: ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'],
    ol: ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'],
    li: ['menuitem', 'option', 'row', 'tab', 'treeitem'],
    table: ['grid'],
    td: ['gridcell'],
  }],

  // tabIndex should only be declared on interactive elements
  'jsx-a11y/no-noninteractive-tabindex': ['error', {
    tags: [],
    roles: ['tabpanel'],
  }],

  // Enforce that elements with interactive handlers like onClick have a role attribute
  'jsx-a11y/no-static-element-interactions': ['error', {
    handlers: [
      'onClick',
      'onMouseDown',
      'onMouseUp',
      'onKeyPress',
      'onKeyDown',
      'onKeyUp',
    ],
  }],
};

/**
 * Combined export of all Airbnb rules
 */
export default {
  ...bestPractices,
  ...variables,
  ...es6,
  ...errors,
  ...react,
  ...reactJsx,
  ...a11y,
};

export {
  bestPractices,
  variables,
  es6,
  errors,
  react,
  reactJsx,
  a11y,
  confusingBrowserGlobals,
};
