"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // node_modules/redux-persist/lib/storage/getStorage.js
  var require_getStorage = __commonJS({
    "node_modules/redux-persist/lib/storage/getStorage.js"(exports) {
      "use strict";
      exports.__esModule = true;
      exports.default = getStorage;
      function _typeof2(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof2 = function _typeof3(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof2 = function _typeof3(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof2(obj);
      }
      function noop2() {
      }
      var noopStorage = {
        getItem: noop2,
        setItem: noop2,
        removeItem: noop2
      };
      function hasStorage(storageType) {
        if ((typeof self === "undefined" ? "undefined" : _typeof2(self)) !== "object" || !(storageType in self)) {
          return false;
        }
        try {
          var storage2 = self[storageType];
          var testKey = "redux-persist ".concat(storageType, " test");
          storage2.setItem(testKey, "test");
          storage2.getItem(testKey);
          storage2.removeItem(testKey);
        } catch (e) {
          if (true) console.warn("redux-persist ".concat(storageType, " test failed, persistence will be disabled."));
          return false;
        }
        return true;
      }
      function getStorage(type) {
        var storageType = "".concat(type, "Storage");
        if (hasStorage(storageType)) return self[storageType];
        else {
          if (true) {
            console.error("redux-persist failed to create sync storage. falling back to noop storage.");
          }
          return noopStorage;
        }
      }
    }
  });

  // node_modules/redux-persist/lib/storage/createWebStorage.js
  var require_createWebStorage = __commonJS({
    "node_modules/redux-persist/lib/storage/createWebStorage.js"(exports) {
      "use strict";
      exports.__esModule = true;
      exports.default = createWebStorage;
      var _getStorage = _interopRequireDefault(require_getStorage());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function createWebStorage(type) {
        var storage2 = (0, _getStorage.default)(type);
        return {
          getItem: function getItem(key) {
            return new Promise(function(resolve, reject) {
              resolve(storage2.getItem(key));
            });
          },
          setItem: function setItem(key, item) {
            return new Promise(function(resolve, reject) {
              resolve(storage2.setItem(key, item));
            });
          },
          removeItem: function removeItem(key) {
            return new Promise(function(resolve, reject) {
              resolve(storage2.removeItem(key));
            });
          }
        };
      }
    }
  });

  // node_modules/redux-persist/lib/storage/index.js
  var require_storage = __commonJS({
    "node_modules/redux-persist/lib/storage/index.js"(exports) {
      "use strict";
      exports.__esModule = true;
      exports.default = void 0;
      var _createWebStorage = _interopRequireDefault(require_createWebStorage());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      var _default = (0, _createWebStorage.default)("local");
      exports.default = _default;
    }
  });

  // node_modules/redux/dist/redux.mjs
  var $$observable = /* @__PURE__ */ (() => typeof Symbol === "function" && Symbol.observable || "@@observable")();
  var symbol_observable_default = $$observable;
  var randomString = () => Math.random().toString(36).substring(7).split("").join(".");
  var ActionTypes = {
    INIT: `@@redux/INIT${/* @__PURE__ */ randomString()}`,
    REPLACE: `@@redux/REPLACE${/* @__PURE__ */ randomString()}`,
    PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${randomString()}`
  };
  var actionTypes_default = ActionTypes;
  function isPlainObject(obj) {
    if (typeof obj !== "object" || obj === null)
      return false;
    let proto = obj;
    while (Object.getPrototypeOf(proto) !== null) {
      proto = Object.getPrototypeOf(proto);
    }
    return Object.getPrototypeOf(obj) === proto || Object.getPrototypeOf(obj) === null;
  }
  function miniKindOf(val) {
    if (val === void 0)
      return "undefined";
    if (val === null)
      return "null";
    const type = typeof val;
    switch (type) {
      case "boolean":
      case "string":
      case "number":
      case "symbol":
      case "function": {
        return type;
      }
    }
    if (Array.isArray(val))
      return "array";
    if (isDate(val))
      return "date";
    if (isError(val))
      return "error";
    const constructorName = ctorName(val);
    switch (constructorName) {
      case "Symbol":
      case "Promise":
      case "WeakMap":
      case "WeakSet":
      case "Map":
      case "Set":
        return constructorName;
    }
    return Object.prototype.toString.call(val).slice(8, -1).toLowerCase().replace(/\s/g, "");
  }
  function ctorName(val) {
    return typeof val.constructor === "function" ? val.constructor.name : null;
  }
  function isError(val) {
    return val instanceof Error || typeof val.message === "string" && val.constructor && typeof val.constructor.stackTraceLimit === "number";
  }
  function isDate(val) {
    if (val instanceof Date)
      return true;
    return typeof val.toDateString === "function" && typeof val.getDate === "function" && typeof val.setDate === "function";
  }
  function kindOf(val) {
    let typeOfVal = typeof val;
    if (true) {
      typeOfVal = miniKindOf(val);
    }
    return typeOfVal;
  }
  function createStore(reducer, preloadedState, enhancer) {
    if (typeof reducer !== "function") {
      throw new Error(false ? formatProdErrorMessage(2) : `Expected the root reducer to be a function. Instead, received: '${kindOf(reducer)}'`);
    }
    if (typeof preloadedState === "function" && typeof enhancer === "function" || typeof enhancer === "function" && typeof arguments[3] === "function") {
      throw new Error(false ? formatProdErrorMessage(0) : "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.");
    }
    if (typeof preloadedState === "function" && typeof enhancer === "undefined") {
      enhancer = preloadedState;
      preloadedState = void 0;
    }
    if (typeof enhancer !== "undefined") {
      if (typeof enhancer !== "function") {
        throw new Error(false ? formatProdErrorMessage(1) : `Expected the enhancer to be a function. Instead, received: '${kindOf(enhancer)}'`);
      }
      return enhancer(createStore)(reducer, preloadedState);
    }
    let currentReducer = reducer;
    let currentState = preloadedState;
    let currentListeners = /* @__PURE__ */ new Map();
    let nextListeners = currentListeners;
    let listenerIdCounter = 0;
    let isDispatching = false;
    function ensureCanMutateNextListeners() {
      if (nextListeners === currentListeners) {
        nextListeners = /* @__PURE__ */ new Map();
        currentListeners.forEach((listener2, key) => {
          nextListeners.set(key, listener2);
        });
      }
    }
    function getState() {
      if (isDispatching) {
        throw new Error(false ? formatProdErrorMessage(3) : "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
      }
      return currentState;
    }
    function subscribe(listener2) {
      if (typeof listener2 !== "function") {
        throw new Error(false ? formatProdErrorMessage(4) : `Expected the listener to be a function. Instead, received: '${kindOf(listener2)}'`);
      }
      if (isDispatching) {
        throw new Error(false ? formatProdErrorMessage(5) : "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.");
      }
      let isSubscribed = true;
      ensureCanMutateNextListeners();
      const listenerId = listenerIdCounter++;
      nextListeners.set(listenerId, listener2);
      return function unsubscribe() {
        if (!isSubscribed) {
          return;
        }
        if (isDispatching) {
          throw new Error(false ? formatProdErrorMessage(6) : "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.");
        }
        isSubscribed = false;
        ensureCanMutateNextListeners();
        nextListeners.delete(listenerId);
        currentListeners = null;
      };
    }
    function dispatch(action) {
      if (!isPlainObject(action)) {
        throw new Error(false ? formatProdErrorMessage(7) : `Actions must be plain objects. Instead, the actual type was: '${kindOf(action)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`);
      }
      if (typeof action.type === "undefined") {
        throw new Error(false ? formatProdErrorMessage(8) : 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.');
      }
      if (typeof action.type !== "string") {
        throw new Error(false ? formatProdErrorMessage(17) : `Action "type" property must be a string. Instead, the actual type was: '${kindOf(action.type)}'. Value was: '${action.type}' (stringified)`);
      }
      if (isDispatching) {
        throw new Error(false ? formatProdErrorMessage(9) : "Reducers may not dispatch actions.");
      }
      try {
        isDispatching = true;
        currentState = currentReducer(currentState, action);
      } finally {
        isDispatching = false;
      }
      const listeners = currentListeners = nextListeners;
      listeners.forEach((listener2) => {
        listener2();
      });
      return action;
    }
    function replaceReducer(nextReducer) {
      if (typeof nextReducer !== "function") {
        throw new Error(false ? formatProdErrorMessage(10) : `Expected the nextReducer to be a function. Instead, received: '${kindOf(nextReducer)}`);
      }
      currentReducer = nextReducer;
      dispatch({
        type: actionTypes_default.REPLACE
      });
    }
    function observable() {
      const outerSubscribe = subscribe;
      return {
        /**
         * The minimal observable subscription method.
         * @param observer Any object that can be used as an observer.
         * The observer object should have a `next` method.
         * @returns An object with an `unsubscribe` method that can
         * be used to unsubscribe the observable from the store, and prevent further
         * emission of values from the observable.
         */
        subscribe(observer) {
          if (typeof observer !== "object" || observer === null) {
            throw new Error(false ? formatProdErrorMessage(11) : `Expected the observer to be an object. Instead, received: '${kindOf(observer)}'`);
          }
          function observeState() {
            const observerAsObserver = observer;
            if (observerAsObserver.next) {
              observerAsObserver.next(getState());
            }
          }
          observeState();
          const unsubscribe = outerSubscribe(observeState);
          return {
            unsubscribe
          };
        },
        [symbol_observable_default]() {
          return this;
        }
      };
    }
    dispatch({
      type: actionTypes_default.INIT
    });
    const store2 = {
      dispatch,
      subscribe,
      getState,
      replaceReducer,
      [symbol_observable_default]: observable
    };
    return store2;
  }
  function warning(message) {
    if (typeof console !== "undefined" && typeof console.error === "function") {
      console.error(message);
    }
    try {
      throw new Error(message);
    } catch (e) {
    }
  }
  function getUnexpectedStateShapeWarningMessage(inputState, reducers, action, unexpectedKeyCache) {
    const reducerKeys = Object.keys(reducers);
    const argumentName = action && action.type === actionTypes_default.INIT ? "preloadedState argument passed to createStore" : "previous state received by the reducer";
    if (reducerKeys.length === 0) {
      return "Store does not have a valid reducer. Make sure the argument passed to combineReducers is an object whose values are reducers.";
    }
    if (!isPlainObject(inputState)) {
      return `The ${argumentName} has unexpected type of "${kindOf(inputState)}". Expected argument to be an object with the following keys: "${reducerKeys.join('", "')}"`;
    }
    const unexpectedKeys = Object.keys(inputState).filter((key) => !reducers.hasOwnProperty(key) && !unexpectedKeyCache[key]);
    unexpectedKeys.forEach((key) => {
      unexpectedKeyCache[key] = true;
    });
    if (action && action.type === actionTypes_default.REPLACE)
      return;
    if (unexpectedKeys.length > 0) {
      return `Unexpected ${unexpectedKeys.length > 1 ? "keys" : "key"} "${unexpectedKeys.join('", "')}" found in ${argumentName}. Expected to find one of the known reducer keys instead: "${reducerKeys.join('", "')}". Unexpected keys will be ignored.`;
    }
  }
  function assertReducerShape(reducers) {
    Object.keys(reducers).forEach((key) => {
      const reducer = reducers[key];
      const initialState5 = reducer(void 0, {
        type: actionTypes_default.INIT
      });
      if (typeof initialState5 === "undefined") {
        throw new Error(false ? formatProdErrorMessage(12) : `The slice reducer for key "${key}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`);
      }
      if (typeof reducer(void 0, {
        type: actionTypes_default.PROBE_UNKNOWN_ACTION()
      }) === "undefined") {
        throw new Error(false ? formatProdErrorMessage(13) : `The slice reducer for key "${key}" returned undefined when probed with a random type. Don't try to handle '${actionTypes_default.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`);
      }
    });
  }
  function combineReducers(reducers) {
    const reducerKeys = Object.keys(reducers);
    const finalReducers = {};
    for (let i = 0; i < reducerKeys.length; i++) {
      const key = reducerKeys[i];
      if (true) {
        if (typeof reducers[key] === "undefined") {
          warning(`No reducer provided for key "${key}"`);
        }
      }
      if (typeof reducers[key] === "function") {
        finalReducers[key] = reducers[key];
      }
    }
    const finalReducerKeys = Object.keys(finalReducers);
    let unexpectedKeyCache;
    if (true) {
      unexpectedKeyCache = {};
    }
    let shapeAssertionError;
    try {
      assertReducerShape(finalReducers);
    } catch (e) {
      shapeAssertionError = e;
    }
    return function combination(state = {}, action) {
      if (shapeAssertionError) {
        throw shapeAssertionError;
      }
      if (true) {
        const warningMessage = getUnexpectedStateShapeWarningMessage(state, finalReducers, action, unexpectedKeyCache);
        if (warningMessage) {
          warning(warningMessage);
        }
      }
      let hasChanged = false;
      const nextState = {};
      for (let i = 0; i < finalReducerKeys.length; i++) {
        const key = finalReducerKeys[i];
        const reducer = finalReducers[key];
        const previousStateForKey = state[key];
        const nextStateForKey = reducer(previousStateForKey, action);
        if (typeof nextStateForKey === "undefined") {
          const actionType = action && action.type;
          throw new Error(false ? formatProdErrorMessage(14) : `When called with an action of type ${actionType ? `"${String(actionType)}"` : "(unknown type)"}, the slice reducer for key "${key}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`);
        }
        nextState[key] = nextStateForKey;
        hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
      }
      hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
      return hasChanged ? nextState : state;
    };
  }
  function compose(...funcs) {
    if (funcs.length === 0) {
      return (arg) => arg;
    }
    if (funcs.length === 1) {
      return funcs[0];
    }
    return funcs.reduce((a, b) => (...args) => a(b(...args)));
  }
  function applyMiddleware(...middlewares) {
    return (createStore2) => (reducer, preloadedState) => {
      const store2 = createStore2(reducer, preloadedState);
      let dispatch = () => {
        throw new Error(false ? formatProdErrorMessage(15) : "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.");
      };
      const middlewareAPI = {
        getState: store2.getState,
        dispatch: (action, ...args) => dispatch(action, ...args)
      };
      const chain = middlewares.map((middleware) => middleware(middlewareAPI));
      dispatch = compose(...chain)(store2.dispatch);
      return __spreadProps(__spreadValues({}, store2), {
        dispatch
      });
    };
  }
  function isAction(action) {
    return isPlainObject(action) && "type" in action && typeof action.type === "string";
  }

  // node_modules/immer/dist/immer.mjs
  var NOTHING = Symbol.for("immer-nothing");
  var DRAFTABLE = Symbol.for("immer-draftable");
  var DRAFT_STATE = Symbol.for("immer-state");
  var errors = true ? [
    // All error codes, starting by 0:
    function(plugin) {
      return `The plugin for '${plugin}' has not been loaded into Immer. To enable the plugin, import and call \`enable${plugin}()\` when initializing your application.`;
    },
    function(thing) {
      return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${thing}'`;
    },
    "This object has been frozen and should not be mutated",
    function(data) {
      return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + data;
    },
    "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
    "Immer forbids circular references",
    "The first or second argument to `produce` must be a function",
    "The third argument to `produce` must be a function or undefined",
    "First argument to `createDraft` must be a plain object, an array, or an immerable object",
    "First argument to `finishDraft` must be a draft returned by `createDraft`",
    function(thing) {
      return `'current' expects a draft, got: ${thing}`;
    },
    "Object.defineProperty() cannot be used on an Immer draft",
    "Object.setPrototypeOf() cannot be used on an Immer draft",
    "Immer only supports deleting array indices",
    "Immer only supports setting array indices and the 'length' property",
    function(thing) {
      return `'original' expects a draft, got: ${thing}`;
    }
    // Note: if more errors are added, the errorOffset in Patches.ts should be increased
    // See Patches.ts for additional errors
  ] : [];
  function die(error, ...args) {
    if (true) {
      const e = errors[error];
      const msg = typeof e === "function" ? e.apply(null, args) : e;
      throw new Error(`[Immer] ${msg}`);
    }
    throw new Error(
      `[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`
    );
  }
  var getPrototypeOf = Object.getPrototypeOf;
  function isDraft(value) {
    return !!value && !!value[DRAFT_STATE];
  }
  function isDraftable(value) {
    var _a;
    if (!value)
      return false;
    return isPlainObject2(value) || Array.isArray(value) || !!value[DRAFTABLE] || !!((_a = value.constructor) == null ? void 0 : _a[DRAFTABLE]) || isMap(value) || isSet(value);
  }
  var objectCtorString = Object.prototype.constructor.toString();
  function isPlainObject2(value) {
    if (!value || typeof value !== "object")
      return false;
    const proto = getPrototypeOf(value);
    if (proto === null) {
      return true;
    }
    const Ctor = Object.hasOwnProperty.call(proto, "constructor") && proto.constructor;
    if (Ctor === Object)
      return true;
    return typeof Ctor == "function" && Function.toString.call(Ctor) === objectCtorString;
  }
  function each(obj, iter) {
    if (getArchtype(obj) === 0) {
      Reflect.ownKeys(obj).forEach((key) => {
        iter(key, obj[key], obj);
      });
    } else {
      obj.forEach((entry, index) => iter(index, entry, obj));
    }
  }
  function getArchtype(thing) {
    const state = thing[DRAFT_STATE];
    return state ? state.type_ : Array.isArray(thing) ? 1 : isMap(thing) ? 2 : isSet(thing) ? 3 : 0;
  }
  function has(thing, prop) {
    return getArchtype(thing) === 2 ? thing.has(prop) : Object.prototype.hasOwnProperty.call(thing, prop);
  }
  function set(thing, propOrOldValue, value) {
    const t = getArchtype(thing);
    if (t === 2)
      thing.set(propOrOldValue, value);
    else if (t === 3) {
      thing.add(value);
    } else
      thing[propOrOldValue] = value;
  }
  function is(x, y) {
    if (x === y) {
      return x !== 0 || 1 / x === 1 / y;
    } else {
      return x !== x && y !== y;
    }
  }
  function isMap(target) {
    return target instanceof Map;
  }
  function isSet(target) {
    return target instanceof Set;
  }
  function latest(state) {
    return state.copy_ || state.base_;
  }
  function shallowCopy(base, strict) {
    if (isMap(base)) {
      return new Map(base);
    }
    if (isSet(base)) {
      return new Set(base);
    }
    if (Array.isArray(base))
      return Array.prototype.slice.call(base);
    const isPlain2 = isPlainObject2(base);
    if (strict === true || strict === "class_only" && !isPlain2) {
      const descriptors = Object.getOwnPropertyDescriptors(base);
      delete descriptors[DRAFT_STATE];
      let keys = Reflect.ownKeys(descriptors);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const desc = descriptors[key];
        if (desc.writable === false) {
          desc.writable = true;
          desc.configurable = true;
        }
        if (desc.get || desc.set)
          descriptors[key] = {
            configurable: true,
            writable: true,
            // could live with !!desc.set as well here...
            enumerable: desc.enumerable,
            value: base[key]
          };
      }
      return Object.create(getPrototypeOf(base), descriptors);
    } else {
      const proto = getPrototypeOf(base);
      if (proto !== null && isPlain2) {
        return __spreadValues({}, base);
      }
      const obj = Object.create(proto);
      return Object.assign(obj, base);
    }
  }
  function freeze(obj, deep = false) {
    if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj))
      return obj;
    if (getArchtype(obj) > 1) {
      obj.set = obj.add = obj.clear = obj.delete = dontMutateFrozenCollections;
    }
    Object.freeze(obj);
    if (deep)
      Object.entries(obj).forEach(([key, value]) => freeze(value, true));
    return obj;
  }
  function dontMutateFrozenCollections() {
    die(2);
  }
  function isFrozen(obj) {
    return Object.isFrozen(obj);
  }
  var plugins = {};
  function getPlugin(pluginKey) {
    const plugin = plugins[pluginKey];
    if (!plugin) {
      die(0, pluginKey);
    }
    return plugin;
  }
  var currentScope;
  function getCurrentScope() {
    return currentScope;
  }
  function createScope(parent_, immer_) {
    return {
      drafts_: [],
      parent_,
      immer_,
      // Whenever the modified draft contains a draft from another scope, we
      // need to prevent auto-freezing so the unowned draft can be finalized.
      canAutoFreeze_: true,
      unfinalizedDrafts_: 0
    };
  }
  function usePatchesInScope(scope, patchListener) {
    if (patchListener) {
      getPlugin("Patches");
      scope.patches_ = [];
      scope.inversePatches_ = [];
      scope.patchListener_ = patchListener;
    }
  }
  function revokeScope(scope) {
    leaveScope(scope);
    scope.drafts_.forEach(revokeDraft);
    scope.drafts_ = null;
  }
  function leaveScope(scope) {
    if (scope === currentScope) {
      currentScope = scope.parent_;
    }
  }
  function enterScope(immer2) {
    return currentScope = createScope(currentScope, immer2);
  }
  function revokeDraft(draft) {
    const state = draft[DRAFT_STATE];
    if (state.type_ === 0 || state.type_ === 1)
      state.revoke_();
    else
      state.revoked_ = true;
  }
  function processResult(result, scope) {
    scope.unfinalizedDrafts_ = scope.drafts_.length;
    const baseDraft = scope.drafts_[0];
    const isReplaced = result !== void 0 && result !== baseDraft;
    if (isReplaced) {
      if (baseDraft[DRAFT_STATE].modified_) {
        revokeScope(scope);
        die(4);
      }
      if (isDraftable(result)) {
        result = finalize(scope, result);
        if (!scope.parent_)
          maybeFreeze(scope, result);
      }
      if (scope.patches_) {
        getPlugin("Patches").generateReplacementPatches_(
          baseDraft[DRAFT_STATE].base_,
          result,
          scope.patches_,
          scope.inversePatches_
        );
      }
    } else {
      result = finalize(scope, baseDraft, []);
    }
    revokeScope(scope);
    if (scope.patches_) {
      scope.patchListener_(scope.patches_, scope.inversePatches_);
    }
    return result !== NOTHING ? result : void 0;
  }
  function finalize(rootScope, value, path) {
    if (isFrozen(value))
      return value;
    const state = value[DRAFT_STATE];
    if (!state) {
      each(
        value,
        (key, childValue) => finalizeProperty(rootScope, state, value, key, childValue, path)
      );
      return value;
    }
    if (state.scope_ !== rootScope)
      return value;
    if (!state.modified_) {
      maybeFreeze(rootScope, state.base_, true);
      return state.base_;
    }
    if (!state.finalized_) {
      state.finalized_ = true;
      state.scope_.unfinalizedDrafts_--;
      const result = state.copy_;
      let resultEach = result;
      let isSet2 = false;
      if (state.type_ === 3) {
        resultEach = new Set(result);
        result.clear();
        isSet2 = true;
      }
      each(
        resultEach,
        (key, childValue) => finalizeProperty(rootScope, state, result, key, childValue, path, isSet2)
      );
      maybeFreeze(rootScope, result, false);
      if (path && rootScope.patches_) {
        getPlugin("Patches").generatePatches_(
          state,
          path,
          rootScope.patches_,
          rootScope.inversePatches_
        );
      }
    }
    return state.copy_;
  }
  function finalizeProperty(rootScope, parentState, targetObject, prop, childValue, rootPath, targetIsSet) {
    if (childValue === targetObject)
      die(5);
    if (isDraft(childValue)) {
      const path = rootPath && parentState && parentState.type_ !== 3 && // Set objects are atomic since they have no keys.
      !has(parentState.assigned_, prop) ? rootPath.concat(prop) : void 0;
      const res = finalize(rootScope, childValue, path);
      set(targetObject, prop, res);
      if (isDraft(res)) {
        rootScope.canAutoFreeze_ = false;
      } else
        return;
    } else if (targetIsSet) {
      targetObject.add(childValue);
    }
    if (isDraftable(childValue) && !isFrozen(childValue)) {
      if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
        return;
      }
      finalize(rootScope, childValue);
      if ((!parentState || !parentState.scope_.parent_) && typeof prop !== "symbol" && Object.prototype.propertyIsEnumerable.call(targetObject, prop))
        maybeFreeze(rootScope, childValue);
    }
  }
  function maybeFreeze(scope, value, deep = false) {
    if (!scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_) {
      freeze(value, deep);
    }
  }
  function createProxyProxy(base, parent) {
    const isArray = Array.isArray(base);
    const state = {
      type_: isArray ? 1 : 0,
      // Track which produce call this is associated with.
      scope_: parent ? parent.scope_ : getCurrentScope(),
      // True for both shallow and deep changes.
      modified_: false,
      // Used during finalization.
      finalized_: false,
      // Track which properties have been assigned (true) or deleted (false).
      assigned_: {},
      // The parent draft state.
      parent_: parent,
      // The base state.
      base_: base,
      // The base proxy.
      draft_: null,
      // set below
      // The base copy with any updated values.
      copy_: null,
      // Called by the `produce` function.
      revoke_: null,
      isManual_: false
    };
    let target = state;
    let traps = objectTraps;
    if (isArray) {
      target = [state];
      traps = arrayTraps;
    }
    const { revoke, proxy } = Proxy.revocable(target, traps);
    state.draft_ = proxy;
    state.revoke_ = revoke;
    return proxy;
  }
  var objectTraps = {
    get(state, prop) {
      if (prop === DRAFT_STATE)
        return state;
      const source = latest(state);
      if (!has(source, prop)) {
        return readPropFromProto(state, source, prop);
      }
      const value = source[prop];
      if (state.finalized_ || !isDraftable(value)) {
        return value;
      }
      if (value === peek(state.base_, prop)) {
        prepareCopy(state);
        return state.copy_[prop] = createProxy(value, state);
      }
      return value;
    },
    has(state, prop) {
      return prop in latest(state);
    },
    ownKeys(state) {
      return Reflect.ownKeys(latest(state));
    },
    set(state, prop, value) {
      const desc = getDescriptorFromProto(latest(state), prop);
      if (desc == null ? void 0 : desc.set) {
        desc.set.call(state.draft_, value);
        return true;
      }
      if (!state.modified_) {
        const current2 = peek(latest(state), prop);
        const currentState = current2 == null ? void 0 : current2[DRAFT_STATE];
        if (currentState && currentState.base_ === value) {
          state.copy_[prop] = value;
          state.assigned_[prop] = false;
          return true;
        }
        if (is(value, current2) && (value !== void 0 || has(state.base_, prop)))
          return true;
        prepareCopy(state);
        markChanged(state);
      }
      if (state.copy_[prop] === value && // special case: handle new props with value 'undefined'
      (value !== void 0 || prop in state.copy_) || // special case: NaN
      Number.isNaN(value) && Number.isNaN(state.copy_[prop]))
        return true;
      state.copy_[prop] = value;
      state.assigned_[prop] = true;
      return true;
    },
    deleteProperty(state, prop) {
      if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
        state.assigned_[prop] = false;
        prepareCopy(state);
        markChanged(state);
      } else {
        delete state.assigned_[prop];
      }
      if (state.copy_) {
        delete state.copy_[prop];
      }
      return true;
    },
    // Note: We never coerce `desc.value` into an Immer draft, because we can't make
    // the same guarantee in ES5 mode.
    getOwnPropertyDescriptor(state, prop) {
      const owner = latest(state);
      const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
      if (!desc)
        return desc;
      return {
        writable: true,
        configurable: state.type_ !== 1 || prop !== "length",
        enumerable: desc.enumerable,
        value: owner[prop]
      };
    },
    defineProperty() {
      die(11);
    },
    getPrototypeOf(state) {
      return getPrototypeOf(state.base_);
    },
    setPrototypeOf() {
      die(12);
    }
  };
  var arrayTraps = {};
  each(objectTraps, (key, fn) => {
    arrayTraps[key] = function() {
      arguments[0] = arguments[0][0];
      return fn.apply(this, arguments);
    };
  });
  arrayTraps.deleteProperty = function(state, prop) {
    if (isNaN(parseInt(prop)))
      die(13);
    return arrayTraps.set.call(this, state, prop, void 0);
  };
  arrayTraps.set = function(state, prop, value) {
    if (prop !== "length" && isNaN(parseInt(prop)))
      die(14);
    return objectTraps.set.call(this, state[0], prop, value, state[0]);
  };
  function peek(draft, prop) {
    const state = draft[DRAFT_STATE];
    const source = state ? latest(state) : draft;
    return source[prop];
  }
  function readPropFromProto(state, source, prop) {
    var _a;
    const desc = getDescriptorFromProto(source, prop);
    return desc ? `value` in desc ? desc.value : (
      // This is a very special case, if the prop is a getter defined by the
      // prototype, we should invoke it with the draft as context!
      (_a = desc.get) == null ? void 0 : _a.call(state.draft_)
    ) : void 0;
  }
  function getDescriptorFromProto(source, prop) {
    if (!(prop in source))
      return void 0;
    let proto = getPrototypeOf(source);
    while (proto) {
      const desc = Object.getOwnPropertyDescriptor(proto, prop);
      if (desc)
        return desc;
      proto = getPrototypeOf(proto);
    }
    return void 0;
  }
  function markChanged(state) {
    if (!state.modified_) {
      state.modified_ = true;
      if (state.parent_) {
        markChanged(state.parent_);
      }
    }
  }
  function prepareCopy(state) {
    if (!state.copy_) {
      state.copy_ = shallowCopy(
        state.base_,
        state.scope_.immer_.useStrictShallowCopy_
      );
    }
  }
  var Immer2 = class {
    constructor(config) {
      this.autoFreeze_ = true;
      this.useStrictShallowCopy_ = false;
      this.produce = (base, recipe, patchListener) => {
        if (typeof base === "function" && typeof recipe !== "function") {
          const defaultBase = recipe;
          recipe = base;
          const self2 = this;
          return function curriedProduce(base2 = defaultBase, ...args) {
            return self2.produce(base2, (draft) => recipe.call(this, draft, ...args));
          };
        }
        if (typeof recipe !== "function")
          die(6);
        if (patchListener !== void 0 && typeof patchListener !== "function")
          die(7);
        let result;
        if (isDraftable(base)) {
          const scope = enterScope(this);
          const proxy = createProxy(base, void 0);
          let hasError = true;
          try {
            result = recipe(proxy);
            hasError = false;
          } finally {
            if (hasError)
              revokeScope(scope);
            else
              leaveScope(scope);
          }
          usePatchesInScope(scope, patchListener);
          return processResult(result, scope);
        } else if (!base || typeof base !== "object") {
          result = recipe(base);
          if (result === void 0)
            result = base;
          if (result === NOTHING)
            result = void 0;
          if (this.autoFreeze_)
            freeze(result, true);
          if (patchListener) {
            const p = [];
            const ip = [];
            getPlugin("Patches").generateReplacementPatches_(base, result, p, ip);
            patchListener(p, ip);
          }
          return result;
        } else
          die(1, base);
      };
      this.produceWithPatches = (base, recipe) => {
        if (typeof base === "function") {
          return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
        }
        let patches, inversePatches;
        const result = this.produce(base, recipe, (p, ip) => {
          patches = p;
          inversePatches = ip;
        });
        return [result, patches, inversePatches];
      };
      if (typeof (config == null ? void 0 : config.autoFreeze) === "boolean")
        this.setAutoFreeze(config.autoFreeze);
      if (typeof (config == null ? void 0 : config.useStrictShallowCopy) === "boolean")
        this.setUseStrictShallowCopy(config.useStrictShallowCopy);
    }
    createDraft(base) {
      if (!isDraftable(base))
        die(8);
      if (isDraft(base))
        base = current(base);
      const scope = enterScope(this);
      const proxy = createProxy(base, void 0);
      proxy[DRAFT_STATE].isManual_ = true;
      leaveScope(scope);
      return proxy;
    }
    finishDraft(draft, patchListener) {
      const state = draft && draft[DRAFT_STATE];
      if (!state || !state.isManual_)
        die(9);
      const { scope_: scope } = state;
      usePatchesInScope(scope, patchListener);
      return processResult(void 0, scope);
    }
    /**
     * Pass true to automatically freeze all copies created by Immer.
     *
     * By default, auto-freezing is enabled.
     */
    setAutoFreeze(value) {
      this.autoFreeze_ = value;
    }
    /**
     * Pass true to enable strict shallow copy.
     *
     * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
     */
    setUseStrictShallowCopy(value) {
      this.useStrictShallowCopy_ = value;
    }
    applyPatches(base, patches) {
      let i;
      for (i = patches.length - 1; i >= 0; i--) {
        const patch = patches[i];
        if (patch.path.length === 0 && patch.op === "replace") {
          base = patch.value;
          break;
        }
      }
      if (i > -1) {
        patches = patches.slice(i + 1);
      }
      const applyPatchesImpl = getPlugin("Patches").applyPatches_;
      if (isDraft(base)) {
        return applyPatchesImpl(base, patches);
      }
      return this.produce(
        base,
        (draft) => applyPatchesImpl(draft, patches)
      );
    }
  };
  function createProxy(value, parent) {
    const draft = isMap(value) ? getPlugin("MapSet").proxyMap_(value, parent) : isSet(value) ? getPlugin("MapSet").proxySet_(value, parent) : createProxyProxy(value, parent);
    const scope = parent ? parent.scope_ : getCurrentScope();
    scope.drafts_.push(draft);
    return draft;
  }
  function current(value) {
    if (!isDraft(value))
      die(10, value);
    return currentImpl(value);
  }
  function currentImpl(value) {
    if (!isDraftable(value) || isFrozen(value))
      return value;
    const state = value[DRAFT_STATE];
    let copy;
    if (state) {
      if (!state.modified_)
        return state.base_;
      state.finalized_ = true;
      copy = shallowCopy(value, state.scope_.immer_.useStrictShallowCopy_);
    } else {
      copy = shallowCopy(value, true);
    }
    each(copy, (key, childValue) => {
      set(copy, key, currentImpl(childValue));
    });
    if (state) {
      state.finalized_ = false;
    }
    return copy;
  }
  var immer = new Immer2();
  var produce = immer.produce;
  var produceWithPatches = immer.produceWithPatches.bind(
    immer
  );
  var setAutoFreeze = immer.setAutoFreeze.bind(immer);
  var setUseStrictShallowCopy = immer.setUseStrictShallowCopy.bind(immer);
  var applyPatches = immer.applyPatches.bind(immer);
  var createDraft = immer.createDraft.bind(immer);
  var finishDraft = immer.finishDraft.bind(immer);

  // node_modules/redux-thunk/dist/redux-thunk.mjs
  function createThunkMiddleware(extraArgument) {
    const middleware = ({ dispatch, getState }) => (next) => (action) => {
      if (typeof action === "function") {
        return action(dispatch, getState, extraArgument);
      }
      return next(action);
    };
    return middleware;
  }
  var thunk = createThunkMiddleware();
  var withExtraArgument = createThunkMiddleware;

  // node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs
  var composeWithDevTools = typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
    if (arguments.length === 0) return void 0;
    if (typeof arguments[0] === "object") return compose;
    return compose.apply(null, arguments);
  };
  var devToolsEnhancer = typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION__ ? window.__REDUX_DEVTOOLS_EXTENSION__ : function() {
    return function(noop3) {
      return noop3;
    };
  };
  var hasMatchFunction = (v) => {
    return v && typeof v.match === "function";
  };
  function createAction(type, prepareAction) {
    function actionCreator(...args) {
      if (prepareAction) {
        let prepared = prepareAction(...args);
        if (!prepared) {
          throw new Error(false ? formatProdErrorMessage(0) : "prepareAction did not return an object");
        }
        return __spreadValues(__spreadValues({
          type,
          payload: prepared.payload
        }, "meta" in prepared && {
          meta: prepared.meta
        }), "error" in prepared && {
          error: prepared.error
        });
      }
      return {
        type,
        payload: args[0]
      };
    }
    actionCreator.toString = () => `${type}`;
    actionCreator.type = type;
    actionCreator.match = (action) => isAction(action) && action.type === type;
    return actionCreator;
  }
  function isActionCreator(action) {
    return typeof action === "function" && "type" in action && // hasMatchFunction only wants Matchers but I don't see the point in rewriting it
    hasMatchFunction(action);
  }
  function getMessage(type) {
    const splitType = type ? `${type}`.split("/") : [];
    const actionName = splitType[splitType.length - 1] || "actionCreator";
    return `Detected an action creator with type "${type || "unknown"}" being dispatched. 
Make sure you're calling the action creator before dispatching, i.e. \`dispatch(${actionName}())\` instead of \`dispatch(${actionName})\`. This is necessary even if the action has no payload.`;
  }
  function createActionCreatorInvariantMiddleware(options = {}) {
    if (false) {
      return () => (next) => (action) => next(action);
    }
    const {
      isActionCreator: isActionCreator2 = isActionCreator
    } = options;
    return () => (next) => (action) => {
      if (isActionCreator2(action)) {
        console.warn(getMessage(action.type));
      }
      return next(action);
    };
  }
  function getTimeMeasureUtils(maxDelay, fnName) {
    let elapsed = 0;
    return {
      measureTime(fn) {
        const started = Date.now();
        try {
          return fn();
        } finally {
          const finished = Date.now();
          elapsed += finished - started;
        }
      },
      warnIfExceeded() {
        if (elapsed > maxDelay) {
          console.warn(`${fnName} took ${elapsed}ms, which is more than the warning threshold of ${maxDelay}ms. 
If your state or actions are very large, you may want to disable the middleware as it might cause too much of a slowdown in development mode. See https://redux-toolkit.js.org/api/getDefaultMiddleware for instructions.
It is disabled in production builds, so you don't need to worry about that.`);
        }
      }
    };
  }
  var Tuple = class _Tuple extends Array {
    constructor(...items) {
      super(...items);
      Object.setPrototypeOf(this, _Tuple.prototype);
    }
    static get [Symbol.species]() {
      return _Tuple;
    }
    concat(...arr) {
      return super.concat.apply(this, arr);
    }
    prepend(...arr) {
      if (arr.length === 1 && Array.isArray(arr[0])) {
        return new _Tuple(...arr[0].concat(this));
      }
      return new _Tuple(...arr.concat(this));
    }
  };
  function freezeDraftable(val) {
    return isDraftable(val) ? produce(val, () => {
    }) : val;
  }
  function emplace(map, key, handler) {
    if (map.has(key)) {
      let value = map.get(key);
      if (handler.update) {
        value = handler.update(value, key, map);
        map.set(key, value);
      }
      return value;
    }
    if (!handler.insert) throw new Error(false ? formatProdErrorMessage(10) : "No insert provided for key not already in map");
    const inserted = handler.insert(key, map);
    map.set(key, inserted);
    return inserted;
  }
  function isImmutableDefault(value) {
    return typeof value !== "object" || value == null || Object.isFrozen(value);
  }
  function trackForMutations(isImmutable, ignorePaths, obj) {
    const trackedProperties = trackProperties(isImmutable, ignorePaths, obj);
    return {
      detectMutations() {
        return detectMutations(isImmutable, ignorePaths, trackedProperties, obj);
      }
    };
  }
  function trackProperties(isImmutable, ignorePaths = [], obj, path = "", checkedObjects = /* @__PURE__ */ new Set()) {
    const tracked = {
      value: obj
    };
    if (!isImmutable(obj) && !checkedObjects.has(obj)) {
      checkedObjects.add(obj);
      tracked.children = {};
      for (const key in obj) {
        const childPath = path ? path + "." + key : key;
        if (ignorePaths.length && ignorePaths.indexOf(childPath) !== -1) {
          continue;
        }
        tracked.children[key] = trackProperties(isImmutable, ignorePaths, obj[key], childPath);
      }
    }
    return tracked;
  }
  function detectMutations(isImmutable, ignoredPaths = [], trackedProperty, obj, sameParentRef = false, path = "") {
    const prevObj = trackedProperty ? trackedProperty.value : void 0;
    const sameRef = prevObj === obj;
    if (sameParentRef && !sameRef && !Number.isNaN(obj)) {
      return {
        wasMutated: true,
        path
      };
    }
    if (isImmutable(prevObj) || isImmutable(obj)) {
      return {
        wasMutated: false
      };
    }
    const keysToDetect = {};
    for (let key in trackedProperty.children) {
      keysToDetect[key] = true;
    }
    for (let key in obj) {
      keysToDetect[key] = true;
    }
    const hasIgnoredPaths = ignoredPaths.length > 0;
    for (let key in keysToDetect) {
      const nestedPath = path ? path + "." + key : key;
      if (hasIgnoredPaths) {
        const hasMatches = ignoredPaths.some((ignored) => {
          if (ignored instanceof RegExp) {
            return ignored.test(nestedPath);
          }
          return nestedPath === ignored;
        });
        if (hasMatches) {
          continue;
        }
      }
      const result = detectMutations(isImmutable, ignoredPaths, trackedProperty.children[key], obj[key], sameRef, nestedPath);
      if (result.wasMutated) {
        return result;
      }
    }
    return {
      wasMutated: false
    };
  }
  function createImmutableStateInvariantMiddleware(options = {}) {
    if (false) {
      return () => (next) => (action) => next(action);
    } else {
      let stringify2 = function(obj, serializer, indent, decycler) {
        return JSON.stringify(obj, getSerialize2(serializer, decycler), indent);
      }, getSerialize2 = function(serializer, decycler) {
        let stack = [], keys = [];
        if (!decycler) decycler = function(_, value) {
          if (stack[0] === value) return "[Circular ~]";
          return "[Circular ~." + keys.slice(0, stack.indexOf(value)).join(".") + "]";
        };
        return function(key, value) {
          if (stack.length > 0) {
            var thisPos = stack.indexOf(this);
            ~thisPos ? stack.splice(thisPos + 1) : stack.push(this);
            ~thisPos ? keys.splice(thisPos, Infinity, key) : keys.push(key);
            if (~stack.indexOf(value)) value = decycler.call(this, key, value);
          } else stack.push(value);
          return serializer == null ? value : serializer.call(this, key, value);
        };
      };
      var stringify = stringify2, getSerialize = getSerialize2;
      let {
        isImmutable = isImmutableDefault,
        ignoredPaths,
        warnAfter = 32
      } = options;
      const track = trackForMutations.bind(null, isImmutable, ignoredPaths);
      return ({
        getState
      }) => {
        let state = getState();
        let tracker = track(state);
        let result;
        return (next) => (action) => {
          const measureUtils = getTimeMeasureUtils(warnAfter, "ImmutableStateInvariantMiddleware");
          measureUtils.measureTime(() => {
            state = getState();
            result = tracker.detectMutations();
            tracker = track(state);
            if (result.wasMutated) {
              throw new Error(false ? formatProdErrorMessage(19) : `A state mutation was detected between dispatches, in the path '${result.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
            }
          });
          const dispatchedAction = next(action);
          measureUtils.measureTime(() => {
            state = getState();
            result = tracker.detectMutations();
            tracker = track(state);
            if (result.wasMutated) {
              throw new Error(false ? formatProdErrorMessage(20) : `A state mutation was detected inside a dispatch, in the path: ${result.path || ""}. Take a look at the reducer(s) handling the action ${stringify2(action)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
            }
          });
          measureUtils.warnIfExceeded();
          return dispatchedAction;
        };
      };
    }
  }
  function isPlain(val) {
    const type = typeof val;
    return val == null || type === "string" || type === "boolean" || type === "number" || Array.isArray(val) || isPlainObject(val);
  }
  function findNonSerializableValue(value, path = "", isSerializable = isPlain, getEntries, ignoredPaths = [], cache) {
    let foundNestedSerializable;
    if (!isSerializable(value)) {
      return {
        keyPath: path || "<root>",
        value
      };
    }
    if (typeof value !== "object" || value === null) {
      return false;
    }
    if (cache == null ? void 0 : cache.has(value)) return false;
    const entries = getEntries != null ? getEntries(value) : Object.entries(value);
    const hasIgnoredPaths = ignoredPaths.length > 0;
    for (const [key, nestedValue] of entries) {
      const nestedPath = path ? path + "." + key : key;
      if (hasIgnoredPaths) {
        const hasMatches = ignoredPaths.some((ignored) => {
          if (ignored instanceof RegExp) {
            return ignored.test(nestedPath);
          }
          return nestedPath === ignored;
        });
        if (hasMatches) {
          continue;
        }
      }
      if (!isSerializable(nestedValue)) {
        return {
          keyPath: nestedPath,
          value: nestedValue
        };
      }
      if (typeof nestedValue === "object") {
        foundNestedSerializable = findNonSerializableValue(nestedValue, nestedPath, isSerializable, getEntries, ignoredPaths, cache);
        if (foundNestedSerializable) {
          return foundNestedSerializable;
        }
      }
    }
    if (cache && isNestedFrozen(value)) cache.add(value);
    return false;
  }
  function isNestedFrozen(value) {
    if (!Object.isFrozen(value)) return false;
    for (const nestedValue of Object.values(value)) {
      if (typeof nestedValue !== "object" || nestedValue === null) continue;
      if (!isNestedFrozen(nestedValue)) return false;
    }
    return true;
  }
  function createSerializableStateInvariantMiddleware(options = {}) {
    if (false) {
      return () => (next) => (action) => next(action);
    } else {
      const {
        isSerializable = isPlain,
        getEntries,
        ignoredActions = [],
        ignoredActionPaths = ["meta.arg", "meta.baseQueryMeta"],
        ignoredPaths = [],
        warnAfter = 32,
        ignoreState = false,
        ignoreActions = false,
        disableCache = false
      } = options;
      const cache = !disableCache && WeakSet ? /* @__PURE__ */ new WeakSet() : void 0;
      return (storeAPI) => (next) => (action) => {
        if (!isAction(action)) {
          return next(action);
        }
        const result = next(action);
        const measureUtils = getTimeMeasureUtils(warnAfter, "SerializableStateInvariantMiddleware");
        if (!ignoreActions && !(ignoredActions.length && ignoredActions.indexOf(action.type) !== -1)) {
          measureUtils.measureTime(() => {
            const foundActionNonSerializableValue = findNonSerializableValue(action, "", isSerializable, getEntries, ignoredActionPaths, cache);
            if (foundActionNonSerializableValue) {
              const {
                keyPath,
                value
              } = foundActionNonSerializableValue;
              console.error(`A non-serializable value was detected in an action, in the path: \`${keyPath}\`. Value:`, value, "\nTake a look at the logic that dispatched this action: ", action, "\n(See https://redux.js.org/faq/actions#why-should-type-be-a-string-or-at-least-serializable-why-should-my-action-types-be-constants)", "\n(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)");
            }
          });
        }
        if (!ignoreState) {
          measureUtils.measureTime(() => {
            const state = storeAPI.getState();
            const foundStateNonSerializableValue = findNonSerializableValue(state, "", isSerializable, getEntries, ignoredPaths, cache);
            if (foundStateNonSerializableValue) {
              const {
                keyPath,
                value
              } = foundStateNonSerializableValue;
              console.error(`A non-serializable value was detected in the state, in the path: \`${keyPath}\`. Value:`, value, `
Take a look at the reducer(s) handling this action type: ${action.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`);
            }
          });
          measureUtils.warnIfExceeded();
        }
        return result;
      };
    }
  }
  function isBoolean(x) {
    return typeof x === "boolean";
  }
  var buildGetDefaultMiddleware = () => function getDefaultMiddleware(options) {
    const {
      thunk: thunk2 = true,
      immutableCheck = true,
      serializableCheck = true,
      actionCreatorCheck = true
    } = options != null ? options : {};
    let middlewareArray = new Tuple();
    if (thunk2) {
      if (isBoolean(thunk2)) {
        middlewareArray.push(thunk);
      } else {
        middlewareArray.push(withExtraArgument(thunk2.extraArgument));
      }
    }
    if (true) {
      if (immutableCheck) {
        let immutableOptions = {};
        if (!isBoolean(immutableCheck)) {
          immutableOptions = immutableCheck;
        }
        middlewareArray.unshift(createImmutableStateInvariantMiddleware(immutableOptions));
      }
      if (serializableCheck) {
        let serializableOptions = {};
        if (!isBoolean(serializableCheck)) {
          serializableOptions = serializableCheck;
        }
        middlewareArray.push(createSerializableStateInvariantMiddleware(serializableOptions));
      }
      if (actionCreatorCheck) {
        let actionCreatorOptions = {};
        if (!isBoolean(actionCreatorCheck)) {
          actionCreatorOptions = actionCreatorCheck;
        }
        middlewareArray.unshift(createActionCreatorInvariantMiddleware(actionCreatorOptions));
      }
    }
    return middlewareArray;
  };
  var SHOULD_AUTOBATCH = "RTK_autoBatch";
  var createQueueWithTimer = (timeout) => {
    return (notify) => {
      setTimeout(notify, timeout);
    };
  };
  var rAF = typeof window !== "undefined" && window.requestAnimationFrame ? window.requestAnimationFrame : createQueueWithTimer(10);
  var autoBatchEnhancer = (options = {
    type: "raf"
  }) => (next) => (...args) => {
    const store2 = next(...args);
    let notifying = true;
    let shouldNotifyAtEndOfTick = false;
    let notificationQueued = false;
    const listeners = /* @__PURE__ */ new Set();
    const queueCallback = options.type === "tick" ? queueMicrotask : options.type === "raf" ? rAF : options.type === "callback" ? options.queueNotification : createQueueWithTimer(options.timeout);
    const notifyListeners = () => {
      notificationQueued = false;
      if (shouldNotifyAtEndOfTick) {
        shouldNotifyAtEndOfTick = false;
        listeners.forEach((l) => l());
      }
    };
    return Object.assign({}, store2, {
      // Override the base `store.subscribe` method to keep original listeners
      // from running if we're delaying notifications
      subscribe(listener2) {
        const wrappedListener = () => notifying && listener2();
        const unsubscribe = store2.subscribe(wrappedListener);
        listeners.add(listener2);
        return () => {
          unsubscribe();
          listeners.delete(listener2);
        };
      },
      // Override the base `store.dispatch` method so that we can check actions
      // for the `shouldAutoBatch` flag and determine if batching is active
      dispatch(action) {
        var _a;
        try {
          notifying = !((_a = action == null ? void 0 : action.meta) == null ? void 0 : _a[SHOULD_AUTOBATCH]);
          shouldNotifyAtEndOfTick = !notifying;
          if (shouldNotifyAtEndOfTick) {
            if (!notificationQueued) {
              notificationQueued = true;
              queueCallback(notifyListeners);
            }
          }
          return store2.dispatch(action);
        } finally {
          notifying = true;
        }
      }
    });
  };
  var buildGetDefaultEnhancers = (middlewareEnhancer) => function getDefaultEnhancers(options) {
    const {
      autoBatch = true
    } = options != null ? options : {};
    let enhancerArray = new Tuple(middlewareEnhancer);
    if (autoBatch) {
      enhancerArray.push(autoBatchEnhancer(typeof autoBatch === "object" ? autoBatch : void 0));
    }
    return enhancerArray;
  };
  function configureStore(options) {
    const getDefaultMiddleware = buildGetDefaultMiddleware();
    const {
      reducer = void 0,
      middleware,
      devTools = true,
      preloadedState = void 0,
      enhancers = void 0
    } = options || {};
    let rootReducer;
    if (typeof reducer === "function") {
      rootReducer = reducer;
    } else if (isPlainObject(reducer)) {
      rootReducer = combineReducers(reducer);
    } else {
      throw new Error(false ? formatProdErrorMessage(1) : "`reducer` is a required argument, and must be a function or an object of functions that can be passed to combineReducers");
    }
    if (middleware && typeof middleware !== "function") {
      throw new Error(false ? formatProdErrorMessage(2) : "`middleware` field must be a callback");
    }
    let finalMiddleware;
    if (typeof middleware === "function") {
      finalMiddleware = middleware(getDefaultMiddleware);
      if (!Array.isArray(finalMiddleware)) {
        throw new Error(false ? formatProdErrorMessage(3) : "when using a middleware builder function, an array of middleware must be returned");
      }
    } else {
      finalMiddleware = getDefaultMiddleware();
    }
    if (finalMiddleware.some((item) => typeof item !== "function")) {
      throw new Error(false ? formatProdErrorMessage(4) : "each middleware provided to configureStore must be a function");
    }
    let finalCompose = compose;
    if (devTools) {
      finalCompose = composeWithDevTools(__spreadValues({
        // Enable capture of stack traces for dispatched Redux actions
        trace: true
      }, typeof devTools === "object" && devTools));
    }
    const middlewareEnhancer = applyMiddleware(...finalMiddleware);
    const getDefaultEnhancers = buildGetDefaultEnhancers(middlewareEnhancer);
    if (enhancers && typeof enhancers !== "function") {
      throw new Error(false ? formatProdErrorMessage(5) : "`enhancers` field must be a callback");
    }
    let storeEnhancers = typeof enhancers === "function" ? enhancers(getDefaultEnhancers) : getDefaultEnhancers();
    if (!Array.isArray(storeEnhancers)) {
      throw new Error(false ? formatProdErrorMessage(6) : "`enhancers` callback must return an array");
    }
    if (storeEnhancers.some((item) => typeof item !== "function")) {
      throw new Error(false ? formatProdErrorMessage(7) : "each enhancer provided to configureStore must be a function");
    }
    if (finalMiddleware.length && !storeEnhancers.includes(middlewareEnhancer)) {
      console.error("middlewares were provided, but middleware enhancer was not included in final enhancers - make sure to call `getDefaultEnhancers`");
    }
    const composedEnhancer = finalCompose(...storeEnhancers);
    return createStore(rootReducer, preloadedState, composedEnhancer);
  }
  function executeReducerBuilderCallback(builderCallback) {
    const actionsMap = {};
    const actionMatchers = [];
    let defaultCaseReducer;
    const builder = {
      addCase(typeOrActionCreator, reducer) {
        if (true) {
          if (actionMatchers.length > 0) {
            throw new Error(false ? formatProdErrorMessage(26) : "`builder.addCase` should only be called before calling `builder.addMatcher`");
          }
          if (defaultCaseReducer) {
            throw new Error(false ? formatProdErrorMessage(27) : "`builder.addCase` should only be called before calling `builder.addDefaultCase`");
          }
        }
        const type = typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
        if (!type) {
          throw new Error(false ? formatProdErrorMessage(28) : "`builder.addCase` cannot be called with an empty action type");
        }
        if (type in actionsMap) {
          throw new Error(false ? formatProdErrorMessage(29) : `\`builder.addCase\` cannot be called with two reducers for the same action type '${type}'`);
        }
        actionsMap[type] = reducer;
        return builder;
      },
      addMatcher(matcher, reducer) {
        if (true) {
          if (defaultCaseReducer) {
            throw new Error(false ? formatProdErrorMessage(30) : "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`");
          }
        }
        actionMatchers.push({
          matcher,
          reducer
        });
        return builder;
      },
      addDefaultCase(reducer) {
        if (true) {
          if (defaultCaseReducer) {
            throw new Error(false ? formatProdErrorMessage(31) : "`builder.addDefaultCase` can only be called once");
          }
        }
        defaultCaseReducer = reducer;
        return builder;
      }
    };
    builderCallback(builder);
    return [actionsMap, actionMatchers, defaultCaseReducer];
  }
  function isStateFunction(x) {
    return typeof x === "function";
  }
  function createReducer(initialState5, mapOrBuilderCallback) {
    if (true) {
      if (typeof mapOrBuilderCallback === "object") {
        throw new Error(false ? formatProdErrorMessage(8) : "The object notation for `createReducer` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createReducer");
      }
    }
    let [actionsMap, finalActionMatchers, finalDefaultCaseReducer] = executeReducerBuilderCallback(mapOrBuilderCallback);
    let getInitialState;
    if (isStateFunction(initialState5)) {
      getInitialState = () => freezeDraftable(initialState5());
    } else {
      const frozenInitialState = freezeDraftable(initialState5);
      getInitialState = () => frozenInitialState;
    }
    function reducer(state = getInitialState(), action) {
      let caseReducers = [actionsMap[action.type], ...finalActionMatchers.filter(({
        matcher
      }) => matcher(action)).map(({
        reducer: reducer2
      }) => reducer2)];
      if (caseReducers.filter((cr) => !!cr).length === 0) {
        caseReducers = [finalDefaultCaseReducer];
      }
      return caseReducers.reduce((previousState, caseReducer) => {
        if (caseReducer) {
          if (isDraft(previousState)) {
            const draft = previousState;
            const result = caseReducer(draft, action);
            if (result === void 0) {
              return previousState;
            }
            return result;
          } else if (!isDraftable(previousState)) {
            const result = caseReducer(previousState, action);
            if (result === void 0) {
              if (previousState === null) {
                return previousState;
              }
              throw Error("A case reducer on a non-draftable value must not return undefined");
            }
            return result;
          } else {
            return produce(previousState, (draft) => {
              return caseReducer(draft, action);
            });
          }
        }
        return previousState;
      }, state);
    }
    reducer.getInitialState = getInitialState;
    return reducer;
  }
  var matches = (matcher, action) => {
    if (hasMatchFunction(matcher)) {
      return matcher.match(action);
    } else {
      return matcher(action);
    }
  };
  function isAnyOf(...matchers) {
    return (action) => {
      return matchers.some((matcher) => matches(matcher, action));
    };
  }
  var urlAlphabet = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW";
  var nanoid = (size = 21) => {
    let id = "";
    let i = size;
    while (i--) {
      id += urlAlphabet[Math.random() * 64 | 0];
    }
    return id;
  };
  var commonProperties = ["name", "message", "stack", "code"];
  var RejectWithValue = class {
    constructor(payload, meta) {
      /*
      type-only property to distinguish between RejectWithValue and FulfillWithMeta
      does not exist at runtime
      */
      __publicField(this, "_type");
      this.payload = payload;
      this.meta = meta;
    }
  };
  var FulfillWithMeta = class {
    constructor(payload, meta) {
      /*
      type-only property to distinguish between RejectWithValue and FulfillWithMeta
      does not exist at runtime
      */
      __publicField(this, "_type");
      this.payload = payload;
      this.meta = meta;
    }
  };
  var miniSerializeError = (value) => {
    if (typeof value === "object" && value !== null) {
      const simpleError = {};
      for (const property of commonProperties) {
        if (typeof value[property] === "string") {
          simpleError[property] = value[property];
        }
      }
      return simpleError;
    }
    return {
      message: String(value)
    };
  };
  var createAsyncThunk = /* @__PURE__ */ (() => {
    function createAsyncThunk2(typePrefix, payloadCreator, options) {
      const fulfilled = createAction(typePrefix + "/fulfilled", (payload, requestId, arg, meta) => ({
        payload,
        meta: __spreadProps(__spreadValues({}, meta || {}), {
          arg,
          requestId,
          requestStatus: "fulfilled"
        })
      }));
      const pending = createAction(typePrefix + "/pending", (requestId, arg, meta) => ({
        payload: void 0,
        meta: __spreadProps(__spreadValues({}, meta || {}), {
          arg,
          requestId,
          requestStatus: "pending"
        })
      }));
      const rejected = createAction(typePrefix + "/rejected", (error, requestId, arg, payload, meta) => ({
        payload,
        error: (options && options.serializeError || miniSerializeError)(error || "Rejected"),
        meta: __spreadProps(__spreadValues({}, meta || {}), {
          arg,
          requestId,
          rejectedWithValue: !!payload,
          requestStatus: "rejected",
          aborted: (error == null ? void 0 : error.name) === "AbortError",
          condition: (error == null ? void 0 : error.name) === "ConditionError"
        })
      }));
      function actionCreator(arg) {
        return (dispatch, getState, extra) => {
          const requestId = (options == null ? void 0 : options.idGenerator) ? options.idGenerator(arg) : nanoid();
          const abortController = new AbortController();
          let abortHandler;
          let abortReason;
          function abort(reason) {
            abortReason = reason;
            abortController.abort();
          }
          const promise = function() {
            return __async(this, null, function* () {
              var _a, _b;
              let finalAction;
              try {
                let conditionResult = (_a = options == null ? void 0 : options.condition) == null ? void 0 : _a.call(options, arg, {
                  getState,
                  extra
                });
                if (isThenable(conditionResult)) {
                  conditionResult = yield conditionResult;
                }
                if (conditionResult === false || abortController.signal.aborted) {
                  throw {
                    name: "ConditionError",
                    message: "Aborted due to condition callback returning false."
                  };
                }
                const abortedPromise = new Promise((_, reject) => {
                  abortHandler = () => {
                    reject({
                      name: "AbortError",
                      message: abortReason || "Aborted"
                    });
                  };
                  abortController.signal.addEventListener("abort", abortHandler);
                });
                dispatch(pending(requestId, arg, (_b = options == null ? void 0 : options.getPendingMeta) == null ? void 0 : _b.call(options, {
                  requestId,
                  arg
                }, {
                  getState,
                  extra
                })));
                finalAction = yield Promise.race([abortedPromise, Promise.resolve(payloadCreator(arg, {
                  dispatch,
                  getState,
                  extra,
                  requestId,
                  signal: abortController.signal,
                  abort,
                  rejectWithValue: (value, meta) => {
                    return new RejectWithValue(value, meta);
                  },
                  fulfillWithValue: (value, meta) => {
                    return new FulfillWithMeta(value, meta);
                  }
                })).then((result) => {
                  if (result instanceof RejectWithValue) {
                    throw result;
                  }
                  if (result instanceof FulfillWithMeta) {
                    return fulfilled(result.payload, requestId, arg, result.meta);
                  }
                  return fulfilled(result, requestId, arg);
                })]);
              } catch (err) {
                finalAction = err instanceof RejectWithValue ? rejected(null, requestId, arg, err.payload, err.meta) : rejected(err, requestId, arg);
              } finally {
                if (abortHandler) {
                  abortController.signal.removeEventListener("abort", abortHandler);
                }
              }
              const skipDispatch = options && !options.dispatchConditionRejection && rejected.match(finalAction) && finalAction.meta.condition;
              if (!skipDispatch) {
                dispatch(finalAction);
              }
              return finalAction;
            });
          }();
          return Object.assign(promise, {
            abort,
            requestId,
            arg,
            unwrap() {
              return promise.then(unwrapResult);
            }
          });
        };
      }
      return Object.assign(actionCreator, {
        pending,
        rejected,
        fulfilled,
        settled: isAnyOf(rejected, fulfilled),
        typePrefix
      });
    }
    createAsyncThunk2.withTypes = () => createAsyncThunk2;
    return createAsyncThunk2;
  })();
  function unwrapResult(action) {
    if (action.meta && action.meta.rejectedWithValue) {
      throw action.payload;
    }
    if (action.error) {
      throw action.error;
    }
    return action.payload;
  }
  function isThenable(value) {
    return value !== null && typeof value === "object" && typeof value.then === "function";
  }
  var asyncThunkSymbol = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
  var asyncThunkCreator = {
    [asyncThunkSymbol]: createAsyncThunk
  };
  function getType(slice, actionKey) {
    return `${slice}/${actionKey}`;
  }
  function buildCreateSlice({
    creators
  } = {}) {
    var _a;
    const cAT = (_a = creators == null ? void 0 : creators.asyncThunk) == null ? void 0 : _a[asyncThunkSymbol];
    return function createSlice2(options) {
      const {
        name,
        reducerPath = name
      } = options;
      if (!name) {
        throw new Error(false ? formatProdErrorMessage(11) : "`name` is a required option for createSlice");
      }
      if (typeof process !== "undefined" && true) {
        if (options.initialState === void 0) {
          console.error("You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`");
        }
      }
      const reducers = (typeof options.reducers === "function" ? options.reducers(buildReducerCreators()) : options.reducers) || {};
      const reducerNames = Object.keys(reducers);
      const context = {
        sliceCaseReducersByName: {},
        sliceCaseReducersByType: {},
        actionCreators: {},
        sliceMatchers: []
      };
      const contextMethods = {
        addCase(typeOrActionCreator, reducer2) {
          const type = typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
          if (!type) {
            throw new Error(false ? formatProdErrorMessage(12) : "`context.addCase` cannot be called with an empty action type");
          }
          if (type in context.sliceCaseReducersByType) {
            throw new Error(false ? formatProdErrorMessage(13) : "`context.addCase` cannot be called with two reducers for the same action type: " + type);
          }
          context.sliceCaseReducersByType[type] = reducer2;
          return contextMethods;
        },
        addMatcher(matcher, reducer2) {
          context.sliceMatchers.push({
            matcher,
            reducer: reducer2
          });
          return contextMethods;
        },
        exposeAction(name2, actionCreator) {
          context.actionCreators[name2] = actionCreator;
          return contextMethods;
        },
        exposeCaseReducer(name2, reducer2) {
          context.sliceCaseReducersByName[name2] = reducer2;
          return contextMethods;
        }
      };
      reducerNames.forEach((reducerName) => {
        const reducerDefinition = reducers[reducerName];
        const reducerDetails = {
          reducerName,
          type: getType(name, reducerName),
          createNotation: typeof options.reducers === "function"
        };
        if (isAsyncThunkSliceReducerDefinition(reducerDefinition)) {
          handleThunkCaseReducerDefinition(reducerDetails, reducerDefinition, contextMethods, cAT);
        } else {
          handleNormalReducerDefinition(reducerDetails, reducerDefinition, contextMethods);
        }
      });
      function buildReducer() {
        if (true) {
          if (typeof options.extraReducers === "object") {
            throw new Error(false ? formatProdErrorMessage(14) : "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice");
          }
        }
        const [extraReducers = {}, actionMatchers = [], defaultCaseReducer = void 0] = typeof options.extraReducers === "function" ? executeReducerBuilderCallback(options.extraReducers) : [options.extraReducers];
        const finalCaseReducers = __spreadValues(__spreadValues({}, extraReducers), context.sliceCaseReducersByType);
        return createReducer(options.initialState, (builder) => {
          for (let key in finalCaseReducers) {
            builder.addCase(key, finalCaseReducers[key]);
          }
          for (let sM of context.sliceMatchers) {
            builder.addMatcher(sM.matcher, sM.reducer);
          }
          for (let m of actionMatchers) {
            builder.addMatcher(m.matcher, m.reducer);
          }
          if (defaultCaseReducer) {
            builder.addDefaultCase(defaultCaseReducer);
          }
        });
      }
      const selectSelf = (state) => state;
      const injectedSelectorCache = /* @__PURE__ */ new Map();
      let _reducer;
      function reducer(state, action) {
        if (!_reducer) _reducer = buildReducer();
        return _reducer(state, action);
      }
      function getInitialState() {
        if (!_reducer) _reducer = buildReducer();
        return _reducer.getInitialState();
      }
      function makeSelectorProps(reducerPath2, injected = false) {
        function selectSlice(state) {
          let sliceState = state[reducerPath2];
          if (typeof sliceState === "undefined") {
            if (injected) {
              sliceState = getInitialState();
            } else if (true) {
              throw new Error(false ? formatProdErrorMessage(15) : "selectSlice returned undefined for an uninjected slice reducer");
            }
          }
          return sliceState;
        }
        function getSelectors(selectState = selectSelf) {
          const selectorCache = emplace(injectedSelectorCache, injected, {
            insert: () => /* @__PURE__ */ new WeakMap()
          });
          return emplace(selectorCache, selectState, {
            insert: () => {
              var _a2;
              const map = {};
              for (const [name2, selector] of Object.entries((_a2 = options.selectors) != null ? _a2 : {})) {
                map[name2] = wrapSelector(selector, selectState, getInitialState, injected);
              }
              return map;
            }
          });
        }
        return {
          reducerPath: reducerPath2,
          getSelectors,
          get selectors() {
            return getSelectors(selectSlice);
          },
          selectSlice
        };
      }
      const slice = __spreadProps(__spreadValues({
        name,
        reducer,
        actions: context.actionCreators,
        caseReducers: context.sliceCaseReducersByName,
        getInitialState
      }, makeSelectorProps(reducerPath)), {
        injectInto(injectable, _a2 = {}) {
          var _b = _a2, {
            reducerPath: pathOpt
          } = _b, config = __objRest(_b, [
            "reducerPath"
          ]);
          const newReducerPath = pathOpt != null ? pathOpt : reducerPath;
          injectable.inject({
            reducerPath: newReducerPath,
            reducer
          }, config);
          return __spreadValues(__spreadValues({}, slice), makeSelectorProps(newReducerPath, true));
        }
      });
      return slice;
    };
  }
  function wrapSelector(selector, selectState, getInitialState, injected) {
    function wrapper(rootState, ...args) {
      let sliceState = selectState(rootState);
      if (typeof sliceState === "undefined") {
        if (injected) {
          sliceState = getInitialState();
        } else if (true) {
          throw new Error(false ? formatProdErrorMessage(16) : "selectState returned undefined for an uninjected slice reducer");
        }
      }
      return selector(sliceState, ...args);
    }
    wrapper.unwrapped = selector;
    return wrapper;
  }
  var createSlice = /* @__PURE__ */ buildCreateSlice();
  function buildReducerCreators() {
    function asyncThunk(payloadCreator, config) {
      return __spreadValues({
        _reducerDefinitionType: "asyncThunk",
        payloadCreator
      }, config);
    }
    asyncThunk.withTypes = () => asyncThunk;
    return {
      reducer(caseReducer) {
        return Object.assign({
          // hack so the wrapping function has the same name as the original
          // we need to create a wrapper so the `reducerDefinitionType` is not assigned to the original
          [caseReducer.name](...args) {
            return caseReducer(...args);
          }
        }[caseReducer.name], {
          _reducerDefinitionType: "reducer"
          /* reducer */
        });
      },
      preparedReducer(prepare, reducer) {
        return {
          _reducerDefinitionType: "reducerWithPrepare",
          prepare,
          reducer
        };
      },
      asyncThunk
    };
  }
  function handleNormalReducerDefinition({
    type,
    reducerName,
    createNotation
  }, maybeReducerWithPrepare, context) {
    let caseReducer;
    let prepareCallback;
    if ("reducer" in maybeReducerWithPrepare) {
      if (createNotation && !isCaseReducerWithPrepareDefinition(maybeReducerWithPrepare)) {
        throw new Error(false ? formatProdErrorMessage(17) : "Please use the `create.preparedReducer` notation for prepared action creators with the `create` notation.");
      }
      caseReducer = maybeReducerWithPrepare.reducer;
      prepareCallback = maybeReducerWithPrepare.prepare;
    } else {
      caseReducer = maybeReducerWithPrepare;
    }
    context.addCase(type, caseReducer).exposeCaseReducer(reducerName, caseReducer).exposeAction(reducerName, prepareCallback ? createAction(type, prepareCallback) : createAction(type));
  }
  function isAsyncThunkSliceReducerDefinition(reducerDefinition) {
    return reducerDefinition._reducerDefinitionType === "asyncThunk";
  }
  function isCaseReducerWithPrepareDefinition(reducerDefinition) {
    return reducerDefinition._reducerDefinitionType === "reducerWithPrepare";
  }
  function handleThunkCaseReducerDefinition({
    type,
    reducerName
  }, reducerDefinition, context, cAT) {
    if (!cAT) {
      throw new Error(false ? formatProdErrorMessage(18) : "Cannot use `create.asyncThunk` in the built-in `createSlice`. Use `buildCreateSlice({ creators: { asyncThunk: asyncThunkCreator } })` to create a customised version of `createSlice`.");
    }
    const {
      payloadCreator,
      fulfilled,
      pending,
      rejected,
      settled,
      options
    } = reducerDefinition;
    const thunk2 = cAT(type, payloadCreator, options);
    context.exposeAction(reducerName, thunk2);
    if (fulfilled) {
      context.addCase(thunk2.fulfilled, fulfilled);
    }
    if (pending) {
      context.addCase(thunk2.pending, pending);
    }
    if (rejected) {
      context.addCase(thunk2.rejected, rejected);
    }
    if (settled) {
      context.addMatcher(thunk2.settled, settled);
    }
    context.exposeCaseReducer(reducerName, {
      fulfilled: fulfilled || noop,
      pending: pending || noop,
      rejected: rejected || noop,
      settled: settled || noop
    });
  }
  function noop() {
  }
  var listener = "listener";
  var completed = "completed";
  var cancelled = "cancelled";
  var taskCancelled = `task-${cancelled}`;
  var taskCompleted = `task-${completed}`;
  var listenerCancelled = `${listener}-${cancelled}`;
  var listenerCompleted = `${listener}-${completed}`;
  var {
    assign
  } = Object;
  var alm = "listenerMiddleware";
  var addListener = /* @__PURE__ */ assign(/* @__PURE__ */ createAction(`${alm}/add`), {
    withTypes: () => addListener
  });
  var clearAllListeners = /* @__PURE__ */ createAction(`${alm}/removeAll`);
  var removeListener = /* @__PURE__ */ assign(/* @__PURE__ */ createAction(`${alm}/remove`), {
    withTypes: () => removeListener
  });
  var ORIGINAL_STATE = Symbol.for("rtk-state-proxy-original");

  // src/redux/slices/challengeSlice.ts
  var initialState = {
    answers: [],
    currentAnswerIndex: 0
  };
  var challengeSlice = createSlice({
    name: "challengeAnswers",
    initialState,
    reducers: {
      addAnswer: (state, action) => {
        state.answers.push(action.payload);
      },
      clearAnswers: (state) => {
        state.answers = [];
      },
      incrementAnswerIndex: (state) => {
        state.currentAnswerIndex++;
      },
      resetAnswerIndex: (state) => {
        state.currentAnswerIndex = 0;
      },
      setFoundAtIndex: (state, action) => {
        const { index, found } = action.payload;
        if (index >= 0 && index < state.answers.length) {
          state.answers[index].found = found;
        } else {
          console.error("Index out of bounds");
        }
      }
    }
  });
  var { addAnswer, clearAnswers, incrementAnswerIndex, resetAnswerIndex, setFoundAtIndex } = challengeSlice.actions;
  var challengeSlice_default = challengeSlice.reducer;

  // src/redux/slices/persisted_mapSlice.ts
  var initialState2 = {
    elements: [
      {
        type: 0 /* challenge */,
        id: "challenge-multiples-facteurs-demi-tunnels-nouvelles-valeurs-v5",
        name: "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        topScore: "0",
        questionBlocks: {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              {
                "value": "Chaque nombre compos\xE9 ne peut s'\xE9crire que d'une seule fa\xE7on comme produit de nombres premiers.",
                "true": true,
                "explanation": "Vrai. La factorisation premi\xE8re d'un nombre est toujours unique. (Cours p.152)"
              },
              {
                "value": "Dans un arbre de facteurs, on peut choisir n'importe quelle paire de d\xE9part \u2014 le r\xE9sultat final sera toujours le m\xEAme.",
                "true": true,
                "explanation": "Vrai. Peu importe la paire choisie pour commencer, la factorisation premi\xE8re finale est identique. (Cours p.153)"
              },
              {
                "value": "Dans un arbre de facteurs, on est oblig\xE9 de commencer par diviser le nombre par 2.",
                "true": false,
                "explanation": "Faux. On peut d\xE9marrer avec n'importe quelle paire de facteurs valide. Le r\xE9sultat final reste identique. (Cours p.153)"
              },
              {
                "value": "Dans un arbre de facteurs, on encercle un nombre uniquement quand il est premier.",
                "true": true,
                "explanation": "Vrai. Un nombre premier signifie que la branche est compl\xE8te \u2014 on l'encercle et on s'arr\xEAte. (Cours p.153)"
              },
              {
                "value": "La m\xE9thode de l'\xE9chelle et la m\xE9thode de l'arbre de facteurs donnent toujours le m\xEAme r\xE9sultat.",
                "true": true,
                "explanation": "Vrai. Les deux m\xE9thodes sont \xE9quivalentes et produisent la m\xEAme factorisation premi\xE8re. (Cours p.155)"
              },
              {
                "value": "Avec la m\xE9thode de l'\xE9chelle, on peut diviser par n'importe quel nombre.",
                "true": false,
                "explanation": "Faux. On doit toujours diviser par le plus petit facteur PREMIER disponible. (Cours p.156)"
              },
              {
                "value": "Pour trouver le PPCM par la m\xE9thode de liste, on cherche le plus petit nombre qui appara\xEEt dans les deux listes de multiples.",
                "true": true,
                "explanation": "Vrai. C'est exactement la d\xE9finition du PPCM : le plus petit multiple commun aux deux nombres. (Cours p.157)"
              },
              {
                "value": "Avec la m\xE9thode des facteurs premiers, un facteur commun aux deux nombres doit \xEAtre compt\xE9 deux fois dans le PPCM.",
                "true": false,
                "explanation": "Faux. Un facteur premier commun est align\xE9 en colonne et compt\xE9 une seule fois dans le PPCM. (Cours p.158)"
              },
              {
                "value": "Le PPCM de deux nombres est toujours inf\xE9rieur ou \xE9gal \xE0 leur produit.",
                "true": true,
                "explanation": "Vrai. Si les deux nombres partagent des facteurs communs, le PPCM sera strictement inf\xE9rieur \xE0 leur produit. (Cours p.157)"
              },
              {
                "value": "Multiplier deux nombres ensemble est toujours la m\xE9thode la plus rapide pour trouver leur PPCM.",
                "true": false,
                "explanation": "Faux. Si les deux nombres partagent des facteurs communs, leur produit sera plus grand que le vrai PPCM. (Cours p.157)"
              }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '112 est un multiple de 8' revient exactement au m\xEAme que dire '8 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 97 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (97 \xD7 1 = 97) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 97, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (97 \xD7 1 = 97) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 121, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 11 pour 121) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 14 est 56, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (112).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 14), leur PPCM (56) sera plus petit que leur produit (112)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '500 + 55n' de L\xE9o, le 500 repr\xE9sente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '500 + 55n' signifie que L\xE9o gagne 500 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 500 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (55n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '115n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '115n' indique que Mia poss\xE9dait 115 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 500 points de retard au d\xE9part, la progression de 115 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (55), l'\xE9cart initial de 500 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 500 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (115 contre 55), l'\xE9cart se r\xE9duit de 60 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 7 de L\xE9o, le calcul correct est 500 + (55 \xD7 7), ce qui donne un score de 885.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 500 + 55n en rempla\xE7ant 'n' par 7." },
              { "value": "On obtient le score total de L\xE9o au niveau 7 en multipliant simplement son score de d\xE9part (500) par 7.", "true": false, "explanation": "Faux. La base (500) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (55) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '115n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 115." },
              { "value": "Le fait de gagner 115 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          }
        },
        answeredQuestions: {
          "1": { "name": "Niveau 1 : Les nuances des Multiples", "questions": [] },
          "2": { "name": "Niveau 2 : Pi\xE8ges de la Divisibilit\xE9", "questions": [] },
          "3": { "name": "Niveau 3 : L'exploration des Facteurs", "questions": [] },
          "4": { "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s", "questions": [] },
          "5": { "name": "Bonus 1 : Interactions Math\xE9matiques", "questions": [] },
          "6": { "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)", "questions": [] }
        }
      },
      {
        type: 0 /* challenge */,
        id: "challenge-multiples-facteurs-demi-tunnels-nouvelles-valeurs-v6",
        name: "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        topScore: "0",
        questionBlocks: {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              {
                "value": "Un nombre compos\xE9 ne peut s'\xE9crire que d'une seule fa\xE7on comme produit de nombres premiers.",
                "true": true,
                "explanation": "Vrai. La factorisation premi\xE8re d'un nombre est toujours unique. (Cours p.152)"
              },
              {
                "value": "Dans un arbre de facteurs, peu importe la paire choisie au d\xE9part \u2014 la factorisation finale est toujours identique.",
                "true": true,
                "explanation": "Vrai. Le choix de la paire de d\xE9part n'influence pas le r\xE9sultat final. (Cours p.153)"
              },
              {
                "value": "Pour construire un arbre de facteurs, il faut obligatoirement commencer par le plus petit facteur premier du nombre.",
                "true": false,
                "explanation": "Faux. On peut d\xE9marrer avec n'importe quelle paire de facteurs valide. Le r\xE9sultat final reste identique. (Cours p.153)"
              },
              {
                "value": "Dans un arbre de facteurs, on encercle un nombre d\xE8s qu'il est premier car la branche est alors termin\xE9e.",
                "true": true,
                "explanation": "Vrai. Un facteur premier signifie que la branche est compl\xE8te \u2014 on l'encercle et on ne le d\xE9compose plus. (Cours p.153)"
              },
              {
                "value": "La m\xE9thode de l'\xE9chelle produit la m\xEAme factorisation premi\xE8re que la m\xE9thode de l'arbre de facteurs.",
                "true": true,
                "explanation": "Vrai. Les deux m\xE9thodes sont \xE9quivalentes et aboutissent toujours au m\xEAme r\xE9sultat. (Cours p.155)"
              },
              {
                "value": "Avec la m\xE9thode de l'\xE9chelle, on peut choisir librement par quel nombre on divise \xE0 chaque \xE9tape.",
                "true": false,
                "explanation": "Faux. On doit toujours diviser par le plus petit facteur PREMIER disponible, pas par n'importe quel nombre. (Cours p.156)"
              },
              {
                "value": "Pour trouver le PPCM par la m\xE9thode de liste, on identifie le plus petit nombre pr\xE9sent dans les deux listes de multiples.",
                "true": true,
                "explanation": "Vrai. C'est la d\xE9finition du PPCM : le plus petit multiple commun aux deux nombres. (Cours p.157)"
              },
              {
                "value": "Dans la m\xE9thode des facteurs premiers, un facteur commun aux deux nombres est compt\xE9 deux fois pour calculer le PPCM.",
                "true": false,
                "explanation": "Faux. Les facteurs communs sont align\xE9s en colonne et compt\xE9s une seule fois dans le PPCM. (Cours p.158)"
              },
              {
                "value": "Si deux nombres n'ont aucun facteur premier en commun, alors leur PPCM est \xE9gal \xE0 leur produit.",
                "true": true,
                "explanation": "Vrai. Sans facteur commun \xE0 partager, aucune r\xE9duction n'est possible \u2014 le PPCM est alors exactement leur produit. (Cours p.157)"
              },
              {
                "value": "Le PPCM de deux nombres est toujours plus grand que chacun des deux nombres.",
                "true": true,
                "explanation": "Vrai. Par d\xE9finition, un multiple d'un nombre est toujours sup\xE9rieur ou \xE9gal \xE0 ce nombre \u2014 et le PPCM est au minimum \xE9gal au plus grand des deux. (Cours p.157)"
              }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '112 est un multiple de 8' revient exactement au m\xEAme que dire '8 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 97 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (97 \xD7 1 = 97) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 97, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (97 \xD7 1 = 97) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 121, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 11 pour 121) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 14 est 56, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (112).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 14), leur PPCM (56) sera plus petit que leur produit (112)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '500 + 55n' de L\xE9o, le 500 repr\xE9sente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '500 + 55n' signifie que L\xE9o gagne 500 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 500 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (55n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '115n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '115n' indique que Mia poss\xE9dait 115 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 500 points de retard au d\xE9part, la progression de 115 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (55), l'\xE9cart initial de 500 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 500 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (115 contre 55), l'\xE9cart se r\xE9duit de 60 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 7 de L\xE9o, le calcul correct est 500 + (55 \xD7 7), ce qui donne un score de 885.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 500 + 55n en rempla\xE7ant 'n' par 7." },
              { "value": "On obtient le score total de L\xE9o au niveau 7 en multipliant simplement son score de d\xE9part (500) par 7.", "true": false, "explanation": "Faux. La base (500) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (55) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '115n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 115." },
              { "value": "Le fait de gagner 115 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          }
        },
        answeredQuestions: {
          "1": { "name": "Niveau 1 : Les nuances des Multiples", "questions": [] },
          "2": { "name": "Niveau 2 : Pi\xE8ges de la Divisibilit\xE9", "questions": [] },
          "3": { "name": "Niveau 3 : L'exploration des Facteurs", "questions": [] },
          "4": { "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s", "questions": [] },
          "5": { "name": "Bonus 1 : Interactions Math\xE9matiques", "questions": [] },
          "6": { "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)", "questions": [] }
        }
      },
      {
        type: 0 /* challenge */,
        id: "challenge-multiples-facteurs-demi-tunnels-nouvelles-valeurs-v7",
        name: "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        topScore: "0",
        questionBlocks: {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              {
                "value": "La factorisation premi\xE8re d'un nombre ne change pas selon la m\xE9thode utilis\xE9e pour la trouver.",
                "true": true,
                "explanation": "Vrai. Qu'on utilise l'arbre ou l'\xE9chelle, la factorisation premi\xE8re est toujours unique. (Cours p.152)"
              },
              {
                "value": "Dans un arbre de facteurs, une branche se termine uniquement quand son bout est un nombre premier.",
                "true": true,
                "explanation": "Vrai. Tant qu'un facteur n'est pas premier, on continue \xE0 le d\xE9composer. (Cours p.153)"
              },
              {
                "value": "Si on change la paire de d\xE9part dans un arbre de facteurs, on obtient une factorisation premi\xE8re diff\xE9rente.",
                "true": false,
                "explanation": "Faux. La paire de d\xE9part n'a aucune influence sur le r\xE9sultat final \u2014 la factorisation est toujours la m\xEAme. (Cours p.153)"
              },
              {
                "value": "Dans un arbre de facteurs, un nombre compos\xE9 doit toujours \xEAtre d\xE9compos\xE9 davantage.",
                "true": true,
                "explanation": "Vrai. Seuls les nombres premiers terminent une branche. Un nombre compos\xE9 doit \xEAtre divis\xE9 en facteurs plus petits. (Cours p.153)"
              },
              {
                "value": "La m\xE9thode de l'\xE9chelle consiste \xE0 diviser successivement par des nombres premiers jusqu'\xE0 obtenir un quotient premier.",
                "true": true,
                "explanation": "Vrai. On divise \xE9tape par \xE9tape par le plus petit premier disponible, jusqu'\xE0 ce que le quotient soit lui-m\xEAme premier. (Cours p.155)"
              },
              {
                "value": "Avec la m\xE9thode de l'\xE9chelle, on s'arr\xEAte d\xE8s que le quotient est un nombre pair.",
                "true": false,
                "explanation": "Faux. On s'arr\xEAte uniquement quand le quotient est un nombre premier \u2014 pair ou impair. (Cours p.155-156)"
              },
              {
                "value": "Le PPCM de deux nombres est toujours un multiple de chacun des deux nombres.",
                "true": true,
                "explanation": "Vrai. Par d\xE9finition, le PPCM est un multiple commun \u2014 il est donc divisible par chacun des deux nombres. (Cours p.157)"
              },
              {
                "value": "Dans la m\xE9thode des facteurs premiers pour le PPCM, on aligne les facteurs communs en colonnes pour ne les compter qu'une seule fois.",
                "true": true,
                "explanation": "Vrai. C'est pr\xE9cis\xE9ment le but de l'alignement vertical : \xE9viter de compter deux fois un facteur partag\xE9. (Cours p.158)"
              },
              {
                "value": "Deux nombres premiers diff\xE9rents ont toujours un PPCM \xE9gal \xE0 leur produit.",
                "true": true,
                "explanation": "Vrai. Deux nombres premiers distincts n'ont aucun facteur commun \u2014 leur PPCM est donc leur produit. (Cours p.157)"
              },
              {
                "value": "Le PPCM de deux nombres peut \xEAtre inf\xE9rieur au plus grand des deux nombres.",
                "true": false,
                "explanation": "Faux. Le PPCM est un multiple commun, il est donc toujours sup\xE9rieur ou \xE9gal au plus grand des deux nombres. (Cours p.157)"
              }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '112 est un multiple de 8' revient exactement au m\xEAme que dire '8 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 97 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (97 \xD7 1 = 97) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 97, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (97 \xD7 1 = 97) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 121, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 11 pour 121) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 14 est 56, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (112).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 14), leur PPCM (56) sera plus petit que leur produit (112)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '500 + 55n' de L\xE9o, le 500 repr\xE9sente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '500 + 55n' signifie que L\xE9o gagne 500 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 500 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (55n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '115n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '115n' indique que Mia poss\xE9dait 115 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 500 points de retard au d\xE9part, la progression de 115 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (55), l'\xE9cart initial de 500 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 500 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (115 contre 55), l'\xE9cart se r\xE9duit de 60 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 7 de L\xE9o, le calcul correct est 500 + (55 \xD7 7), ce qui donne un score de 885.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 500 + 55n en rempla\xE7ant 'n' par 7." },
              { "value": "On obtient le score total de L\xE9o au niveau 7 en multipliant simplement son score de d\xE9part (500) par 7.", "true": false, "explanation": "Faux. La base (500) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (55) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '115n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 115." },
              { "value": "Le fait de gagner 115 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          }
        },
        answeredQuestions: {
          "1": { "name": "Niveau 1 : Les nuances des Multiples", "questions": [] },
          "2": { "name": "Niveau 2 : Pi\xE8ges de la Divisibilit\xE9", "questions": [] },
          "3": { "name": "Niveau 3 : L'exploration des Facteurs", "questions": [] },
          "4": { "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s", "questions": [] },
          "5": { "name": "Bonus 1 : Interactions Math\xE9matiques", "questions": [] },
          "6": { "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)", "questions": [] }
        }
      },
      {
        type: 0 /* challenge */,
        id: "challenge-multiples-facteurs-demi-tunnels-nouvelles-valeurs-v8",
        name: "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        topScore: "0",
        questionBlocks: {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              {
                "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.",
                "true": true,
                "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)"
              },
              {
                "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.",
                "true": true,
                "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)"
              },
              {
                "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.",
                "true": false,
                "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)"
              },
              {
                "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.",
                "true": true,
                "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)"
              },
              {
                "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.",
                "true": true,
                "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)"
              },
              {
                "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.",
                "true": false,
                "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)"
              },
              {
                "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.",
                "true": true,
                "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)"
              },
              {
                "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.",
                "true": false,
                "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)"
              },
              {
                "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.",
                "true": true,
                "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)"
              },
              {
                "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.",
                "true": false,
                "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)"
              }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '112 est un multiple de 8' revient exactement au m\xEAme que dire '8 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 97 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (97 \xD7 1 = 97) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 97, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (97 \xD7 1 = 97) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 121, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 11 pour 121) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 14 est 56, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (112).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 14), leur PPCM (56) sera plus petit que leur produit (112)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '500 + 55n' de L\xE9o, le 500 repr\xE9sente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '500 + 55n' signifie que L\xE9o gagne 500 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 500 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (55n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '115n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '115n' indique que Mia poss\xE9dait 115 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 500 points de retard au d\xE9part, la progression de 115 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (55), l'\xE9cart initial de 500 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 500 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (115 contre 55), l'\xE9cart se r\xE9duit de 60 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 7 de L\xE9o, le calcul correct est 500 + (55 \xD7 7), ce qui donne un score de 885.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 500 + 55n en rempla\xE7ant 'n' par 7." },
              { "value": "On obtient le score total de L\xE9o au niveau 7 en multipliant simplement son score de d\xE9part (500) par 7.", "true": false, "explanation": "Faux. La base (500) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (55) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '115n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 115." },
              { "value": "Le fait de gagner 115 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          }
        },
        answeredQuestions: {
          "1": { "name": "Niveau 1 : Les nuances des Multiples", "questions": [] },
          "2": { "name": "Niveau 2 : Pi\xE8ges de la Divisibilit\xE9", "questions": [] },
          "3": { "name": "Niveau 3 : L'exploration des Facteurs", "questions": [] },
          "4": { "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s", "questions": [] },
          "5": { "name": "Bonus 1 : Interactions Math\xE9matiques", "questions": [] },
          "6": { "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)", "questions": [] }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var1",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '104 est un multiple de 8' revient exactement au m\xEAme que dire '8 est un facteur de 104'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 71 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (71 \xD7 1 = 71) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 71, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (71 \xD7 1 = 71) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 144, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 12 pour 144) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 6 et 15 est 30, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (90).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 6 et 15), leur PPCM (30) sera plus petit que leur produit (90)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '300 + 40n' de L\xE9o, le 300 repr\xE9sente un score de base fixe, et 40n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '300 + 40n' signifie que L\xE9o gagne 300 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 300 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (40n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '85n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '85n' indique que Mia poss\xE9dait 85 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '85 + ...'. Le 'n' indique une multiplication (85 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 300 points de retard au d\xE9part, la progression de 85 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (85) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (40), l'\xE9cart initial de 300 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 300 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (85 contre 40), l'\xE9cart se r\xE9duit de 45 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 5 de L\xE9o, le calcul correct est 300 + (40 \xD7 5), ce qui donne un score de 500.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 300 + 40n en rempla\xE7ant 'n' par 5." },
              { "value": "On obtient le score total de L\xE9o au niveau 5 en multipliant simplement son score de d\xE9part (300) par 5.", "true": false, "explanation": "Faux. La base (300) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (40) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '85n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 85.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 85." },
              { "value": "Le fait de gagner 85 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 85.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var2",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '135 est un multiple de 9' revient exactement au m\xEAme que dire '9 est un facteur de 135'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 83 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (83 \xD7 1 = 83) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 83, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (83 \xD7 1 = 83) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 225, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 15 pour 225) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 4 et 14 est 28, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (56).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 4 et 14), leur PPCM (28) sera plus petit que leur produit (56)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '450 + 30n' de L\xE9o, le 450 repr\xE9sente un score de base fixe, et 30n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '450 + 30n' signifie que L\xE9o gagne 450 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 450 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (30n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '90n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '90n' indique que Mia poss\xE9dait 90 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '90 + ...'. Le 'n' indique une multiplication (90 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 450 points de retard au d\xE9part, la progression de 90 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (90) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (30), l'\xE9cart initial de 450 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 450 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (90 contre 30), l'\xE9cart se r\xE9duit de 60 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 6 de L\xE9o, le calcul correct est 450 + (30 \xD7 6), ce qui donne un score de 630.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 450 + 30n en rempla\xE7ant 'n' par 6." },
              { "value": "On obtient le score total de L\xE9o au niveau 6 en multipliant simplement son score de d\xE9part (450) par 6.", "true": false, "explanation": "Faux. La base (450) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (30) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '90n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 90.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 90." },
              { "value": "Le fait de gagner 90 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 90.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var3",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '126 est un multiple de 7' revient exactement au m\xEAme que dire '7 est un facteur de 126'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 103 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (103 \xD7 1 = 103) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 103, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (103 \xD7 1 = 103) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 64, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 8 pour 64) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 10 et 15 est 30, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (150).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 10 et 15), leur PPCM (30) sera plus petit que leur produit (150)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '700 + 20n' de L\xE9o, le 700 repr\xE9sente un score de base fixe, et 20n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '700 + 20n' signifie que L\xE9o gagne 700 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 700 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (20n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '120n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '120n' indique que Mia poss\xE9dait 120 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '120 + ...'. Le 'n' indique une multiplication (120 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 700 points de retard au d\xE9part, la progression de 120 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (120) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (20), l'\xE9cart initial de 700 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 700 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (120 contre 20), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 4 de L\xE9o, le calcul correct est 700 + (20 \xD7 4), ce qui donne un score de 780.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 700 + 20n en rempla\xE7ant 'n' par 4." },
              { "value": "On obtient le score total de L\xE9o au niveau 4 en multipliant simplement son score de d\xE9part (700) par 4.", "true": false, "explanation": "Faux. La base (700) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (20) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '120n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 120.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 120." },
              { "value": "Le fait de gagner 120 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 120.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var4",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '144 est un multiple de 6' revient exactement au m\xEAme que dire '6 est un facteur de 144'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 107 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (107 \xD7 1 = 107) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 107, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (107 \xD7 1 = 107) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 256, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 16 pour 256) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 12 est 24, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (96).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 12), leur PPCM (24) sera plus petit que leur produit (96)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '250 + 60n' de L\xE9o, le 250 repr\xE9sente un score de base fixe, et 60n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '250 + 60n' signifie que L\xE9o gagne 250 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 250 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (60n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '130n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '130n' indique que Mia poss\xE9dait 130 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '130 + ...'. Le 'n' indique une multiplication (130 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 250 points de retard au d\xE9part, la progression de 130 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (130) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (60), l'\xE9cart initial de 250 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 250 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (130 contre 60), l'\xE9cart se r\xE9duit de 70 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 3 de L\xE9o, le calcul correct est 250 + (60 \xD7 3), ce qui donne un score de 430.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 250 + 60n en rempla\xE7ant 'n' par 3." },
              { "value": "On obtient le score total de L\xE9o au niveau 3 en multipliant simplement son score de d\xE9part (250) par 3.", "true": false, "explanation": "Faux. La base (250) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (60) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '130n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 130.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 130." },
              { "value": "Le fait de gagner 130 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 130.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var5",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '108 est un multiple de 9' revient exactement au m\xEAme que dire '9 est un facteur de 108'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 109 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (109 \xD7 1 = 109) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 109, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (109 \xD7 1 = 109) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 196, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 14 pour 196) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 12 et 16 est 48, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (192).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 12 et 16), leur PPCM (48) sera plus petit que leur produit (192)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '800 + 25n' de L\xE9o, le 800 repr\xE9sente un score de base fixe, et 25n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '800 + 25n' signifie que L\xE9o gagne 800 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 800 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (25n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '150n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '150n' indique que Mia poss\xE9dait 150 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '150 + ...'. Le 'n' indique une multiplication (150 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 800 points de retard au d\xE9part, la progression de 150 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (150) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (25), l'\xE9cart initial de 800 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 800 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (150 contre 25), l'\xE9cart se r\xE9duit de 125 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 8 de L\xE9o, le calcul correct est 800 + (25 \xD7 8), ce qui donne un score de 1000.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 800 + 25n en rempla\xE7ant 'n' par 8." },
              { "value": "On obtient le score total de L\xE9o au niveau 8 en multipliant simplement son score de d\xE9part (800) par 8.", "true": false, "explanation": "Faux. La base (800) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (25) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '150n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 150.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 150." },
              { "value": "Le fait de gagner 150 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 150.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var6",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '168 est un multiple de 8' revient exactement au m\xEAme que dire '8 est un facteur de 168'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 113 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (113 \xD7 1 = 113) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 113, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (113 \xD7 1 = 113) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 81, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 9 pour 81) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 9 et 15 est 45, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (135).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 9 et 15), leur PPCM (45) sera plus petit que leur produit (135)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '350 + 45n' de L\xE9o, le 350 repr\xE9sente un score de base fixe, et 45n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '350 + 45n' signifie que L\xE9o gagne 350 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 350 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (45n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '105n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '105n' indique que Mia poss\xE9dait 105 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '105 + ...'. Le 'n' indique une multiplication (105 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 350 points de retard au d\xE9part, la progression de 105 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (105) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (45), l'\xE9cart initial de 350 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 350 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (105 contre 45), l'\xE9cart se r\xE9duit de 60 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 5 de L\xE9o, le calcul correct est 350 + (45 \xD7 5), ce qui donne un score de 575.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 350 + 45n en rempla\xE7ant 'n' par 5." },
              { "value": "On obtient le score total de L\xE9o au niveau 5 en multipliant simplement son score de d\xE9part (350) par 5.", "true": false, "explanation": "Faux. La base (350) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (45) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '105n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 105.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 105." },
              { "value": "Le fait de gagner 105 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 105.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var7",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '117 est un multiple de 9' revient exactement au m\xEAme que dire '9 est un facteur de 117'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 127 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (127 \xD7 1 = 127) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 127, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (127 \xD7 1 = 127) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 400, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 20 pour 400) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 6 et 21 est 42, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (126).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 6 et 21), leur PPCM (42) sera plus petit que leur produit (126)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '550 + 35n' de L\xE9o, le 550 repr\xE9sente un score de base fixe, et 35n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '550 + 35n' signifie que L\xE9o gagne 550 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 550 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (35n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '95n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '95n' indique que Mia poss\xE9dait 95 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '95 + ...'. Le 'n' indique une multiplication (95 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 550 points de retard au d\xE9part, la progression de 95 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (95) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (35), l'\xE9cart initial de 550 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 550 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (95 contre 35), l'\xE9cart se r\xE9duit de 60 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 7 de L\xE9o, le calcul correct est 550 + (35 \xD7 7), ce qui donne un score de 795.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 550 + 35n en rempla\xE7ant 'n' par 7." },
              { "value": "On obtient le score total de L\xE9o au niveau 7 en multipliant simplement son score de d\xE9part (550) par 7.", "true": false, "explanation": "Faux. La base (550) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (35) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '95n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 95.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 95." },
              { "value": "Le fait de gagner 95 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 95.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var8",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '132 est un multiple de 11' revient exactement au m\xEAme que dire '11 est un facteur de 132'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 131 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (131 \xD7 1 = 131) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 131, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (131 \xD7 1 = 131) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 100, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 10 pour 100) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 14 et 21 est 42, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (294).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 14 et 21), leur PPCM (42) sera plus petit que leur produit (294)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '650 + 50n' de L\xE9o, le 650 repr\xE9sente un score de base fixe, et 50n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '650 + 50n' signifie que L\xE9o gagne 650 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 650 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (50n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '125n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '125n' indique que Mia poss\xE9dait 125 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '125 + ...'. Le 'n' indique une multiplication (125 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 650 points de retard au d\xE9part, la progression de 125 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (125) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (50), l'\xE9cart initial de 650 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 650 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (125 contre 50), l'\xE9cart se r\xE9duit de 75 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 6 de L\xE9o, le calcul correct est 650 + (50 \xD7 6), ce qui donne un score de 950.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 650 + 50n en rempla\xE7ant 'n' par 6." },
              { "value": "On obtient le score total de L\xE9o au niveau 6 en multipliant simplement son score de d\xE9part (650) par 6.", "true": false, "explanation": "Faux. La base (650) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (50) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '125n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 125.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 125." },
              { "value": "Le fait de gagner 125 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 125.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var9",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '156 est un multiple de 12' revient exactement au m\xEAme que dire '12 est un facteur de 156'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 137 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (137 \xD7 1 = 137) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 137, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (137 \xD7 1 = 137) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 324, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 18 pour 324) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 15 et 25 est 75, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (375).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 15 et 25), leur PPCM (75) sera plus petit que leur produit (375)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '400 + 70n' de L\xE9o, le 400 repr\xE9sente un score de base fixe, et 70n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '400 + 70n' signifie que L\xE9o gagne 400 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 400 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (70n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '160n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '160n' indique que Mia poss\xE9dait 160 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '160 + ...'. Le 'n' indique une multiplication (160 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 400 points de retard au d\xE9part, la progression de 160 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (160) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (70), l'\xE9cart initial de 400 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 400 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (160 contre 70), l'\xE9cart se r\xE9duit de 90 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 4 de L\xE9o, le calcul correct est 400 + (70 \xD7 4), ce qui donne un score de 680.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 400 + 70n en rempla\xE7ant 'n' par 4." },
              { "value": "On obtient le score total de L\xE9o au niveau 4 en multipliant simplement son score de d\xE9part (400) par 4.", "true": false, "explanation": "Faux. La base (400) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (70) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '160n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 160.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 160." },
              { "value": "Le fait de gagner 160 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 160.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var10",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '152 est un multiple de 8' revient exactement au m\xEAme que dire '8 est un facteur de 152'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 139 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (139 \xD7 1 = 139) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 139, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (139 \xD7 1 = 139) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 289, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 17 pour 289) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 10 et 25 est 50, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (250).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 10 et 25), leur PPCM (50) sera plus petit que leur produit (250)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '900 + 15n' de L\xE9o, le 900 repr\xE9sente un score de base fixe, et 15n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '900 + 15n' signifie que L\xE9o gagne 900 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 900 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (15n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '110n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '110n' indique que Mia poss\xE9dait 110 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '110 + ...'. Le 'n' indique une multiplication (110 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 900 points de retard au d\xE9part, la progression de 110 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (110) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (15), l'\xE9cart initial de 900 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 900 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (110 contre 15), l'\xE9cart se r\xE9duit de 95 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 9 de L\xE9o, le calcul correct est 900 + (15 \xD7 9), ce qui donne un score de 1035.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 900 + 15n en rempla\xE7ant 'n' par 9." },
              { "value": "On obtient le score total de L\xE9o au niveau 9 en multipliant simplement son score de d\xE9part (900) par 9.", "true": false, "explanation": "Faux. La base (900) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (15) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '110n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 110.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 110." },
              { "value": "Le fait de gagner 110 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 110.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var11",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '112 est un multiple de 7' revient exactement au m\xEAme que dire '7 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 149 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (149 \xD7 1 = 149) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 149, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (149 \xD7 1 = 149) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 441, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 21 pour 441) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 12 et 15 est 60, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (180).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 12 et 15), leur PPCM (60) sera plus petit que leur produit (180)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '950 + 20n' de L\xE9o, le 950 repr\xE9sente un score de base fixe, et 20n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '950 + 20n' signifie que L\xE9o gagne 950 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 950 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (20n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '120n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '120n' indique que Mia poss\xE9dait 120 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '120 + ...'. Le 'n' indique une multiplication (120 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 950 points de retard au d\xE9part, la progression de 120 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (120) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (20), l'\xE9cart initial de 950 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 950 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (120 contre 20), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 8 de L\xE9o, le calcul correct est 950 + (20 \xD7 8), ce qui donne un score de 1110.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 950 + 20n en rempla\xE7ant 'n' par 8." },
              { "value": "On obtient le score total de L\xE9o au niveau 8 en multipliant simplement son score de d\xE9part (950) par 8.", "true": false, "explanation": "Faux. La base (950) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (20) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '120n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 120.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 120." },
              { "value": "Le fait de gagner 120 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 120.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var12",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '114 est un multiple de 6' revient exactement au m\xEAme que dire '6 est un facteur de 114'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 151 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (151 \xD7 1 = 151) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 151, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (151 \xD7 1 = 151) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 484, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 22 pour 484) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 14 et 21 est 42, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (294).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 14 et 21), leur PPCM (42) sera plus petit que leur produit (294)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1000 + 30n' de L\xE9o, le 1000 repr\xE9sente un score de base fixe, et 30n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1000 + 30n' signifie que L\xE9o gagne 1000 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1000 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (30n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '130n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '130n' indique que Mia poss\xE9dait 130 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '130 + ...'. Le 'n' indique une multiplication (130 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1000 points de retard au d\xE9part, la progression de 130 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (130) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (30), l'\xE9cart initial de 1000 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1000 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (130 contre 30), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 9 de L\xE9o, le calcul correct est 1000 + (30 \xD7 9), ce qui donne un score de 1270.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1000 + 30n en rempla\xE7ant 'n' par 9." },
              { "value": "On obtient le score total de L\xE9o au niveau 9 en multipliant simplement son score de d\xE9part (1000) par 9.", "true": false, "explanation": "Faux. La base (1000) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (30) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '130n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 130.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 130." },
              { "value": "Le fait de gagner 130 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 130.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var13",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '128 est un multiple de 8' revient exactement au m\xEAme que dire '8 est un facteur de 128'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 157 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (157 \xD7 1 = 157) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 157, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (157 \xD7 1 = 157) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 529, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 23 pour 529) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 10 et 12 est 60, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (120).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 10 et 12), leur PPCM (60) sera plus petit que leur produit (120)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1050 + 40n' de L\xE9o, le 1050 repr\xE9sente un score de base fixe, et 40n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1050 + 40n' signifie que L\xE9o gagne 1050 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1050 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (40n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '140n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '140n' indique que Mia poss\xE9dait 140 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '140 + ...'. Le 'n' indique une multiplication (140 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1050 points de retard au d\xE9part, la progression de 140 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (140) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (40), l'\xE9cart initial de 1050 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1050 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (140 contre 40), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 5 de L\xE9o, le calcul correct est 1050 + (40 \xD7 5), ce qui donne un score de 1250.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1050 + 40n en rempla\xE7ant 'n' par 5." },
              { "value": "On obtient le score total de L\xE9o au niveau 5 en multipliant simplement son score de d\xE9part (1050) par 5.", "true": false, "explanation": "Faux. La base (1050) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (40) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '140n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 140.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 140." },
              { "value": "Le fait de gagner 140 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 140.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var14",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '135 est un multiple de 5' revient exactement au m\xEAme que dire '5 est un facteur de 135'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 163 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (163 \xD7 1 = 163) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 163, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (163 \xD7 1 = 163) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 576, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 24 pour 576) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 15 et 20 est 60, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (300).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 15 et 20), leur PPCM (60) sera plus petit que leur produit (300)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1100 + 50n' de L\xE9o, le 1100 repr\xE9sente un score de base fixe, et 50n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1100 + 50n' signifie que L\xE9o gagne 1100 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1100 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (50n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '150n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '150n' indique que Mia poss\xE9dait 150 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '150 + ...'. Le 'n' indique une multiplication (150 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1100 points de retard au d\xE9part, la progression de 150 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (150) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (50), l'\xE9cart initial de 1100 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1100 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (150 contre 50), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 6 de L\xE9o, le calcul correct est 1100 + (50 \xD7 6), ce qui donne un score de 1400.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1100 + 50n en rempla\xE7ant 'n' par 6." },
              { "value": "On obtient le score total de L\xE9o au niveau 6 en multipliant simplement son score de d\xE9part (1100) par 6.", "true": false, "explanation": "Faux. La base (1100) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (50) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '150n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 150.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 150." },
              { "value": "Le fait de gagner 150 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 150.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var15",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '144 est un multiple de 12' revient exactement au m\xEAme que dire '12 est un facteur de 144'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 167 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (167 \xD7 1 = 167) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 167, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (167 \xD7 1 = 167) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 625, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 25 pour 625) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 16 et 24 est 48, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (384).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 16 et 24), leur PPCM (48) sera plus petit que leur produit (384)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1150 + 25n' de L\xE9o, le 1150 repr\xE9sente un score de base fixe, et 25n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1150 + 25n' signifie que L\xE9o gagne 1150 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1150 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (25n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '125n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '125n' indique que Mia poss\xE9dait 125 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '125 + ...'. Le 'n' indique une multiplication (125 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1150 points de retard au d\xE9part, la progression de 125 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (125) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (25), l'\xE9cart initial de 1150 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1150 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (125 contre 25), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 4 de L\xE9o, le calcul correct est 1150 + (25 \xD7 4), ce qui donne un score de 1250.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1150 + 25n en rempla\xE7ant 'n' par 4." },
              { "value": "On obtient le score total de L\xE9o au niveau 4 en multipliant simplement son score de d\xE9part (1150) par 4.", "true": false, "explanation": "Faux. La base (1150) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (25) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '125n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 125.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 125." },
              { "value": "Le fait de gagner 125 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 125.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var16",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '150 est un multiple de 10' revient exactement au m\xEAme que dire '10 est un facteur de 150'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 173 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (173 \xD7 1 = 173) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 173, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (173 \xD7 1 = 173) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 676, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 26 pour 676) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 18 et 27 est 54, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (486).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 18 et 27), leur PPCM (54) sera plus petit que leur produit (486)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1200 + 35n' de L\xE9o, le 1200 repr\xE9sente un score de base fixe, et 35n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1200 + 35n' signifie que L\xE9o gagne 1200 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1200 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (35n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '135n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '135n' indique que Mia poss\xE9dait 135 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '135 + ...'. Le 'n' indique une multiplication (135 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1200 points de retard au d\xE9part, la progression de 135 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (135) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (35), l'\xE9cart initial de 1200 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1200 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (135 contre 35), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 7 de L\xE9o, le calcul correct est 1200 + (35 \xD7 7), ce qui donne un score de 1445.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1200 + 35n en rempla\xE7ant 'n' par 7." },
              { "value": "On obtient le score total de L\xE9o au niveau 7 en multipliant simplement son score de d\xE9part (1200) par 7.", "true": false, "explanation": "Faux. La base (1200) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (35) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '135n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 135.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 135." },
              { "value": "Le fait de gagner 135 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 135.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var17",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '162 est un multiple de 9' revient exactement au m\xEAme que dire '9 est un facteur de 162'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 179 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (179 \xD7 1 = 179) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 179, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (179 \xD7 1 = 179) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 729, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 27 pour 729) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 20 et 30 est 60, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (600).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 20 et 30), leur PPCM (60) sera plus petit que leur produit (600)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1250 + 45n' de L\xE9o, le 1250 repr\xE9sente un score de base fixe, et 45n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1250 + 45n' signifie que L\xE9o gagne 1250 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1250 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (45n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '145n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '145n' indique que Mia poss\xE9dait 145 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '145 + ...'. Le 'n' indique une multiplication (145 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1250 points de retard au d\xE9part, la progression de 145 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (145) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (45), l'\xE9cart initial de 1250 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1250 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (145 contre 45), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 8 de L\xE9o, le calcul correct est 1250 + (45 \xD7 8), ce qui donne un score de 1610.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1250 + 45n en rempla\xE7ant 'n' par 8." },
              { "value": "On obtient le score total de L\xE9o au niveau 8 en multipliant simplement son score de d\xE9part (1250) par 8.", "true": false, "explanation": "Faux. La base (1250) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (45) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '145n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 145.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 145." },
              { "value": "Le fait de gagner 145 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 145.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var18",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '176 est un multiple de 11' revient exactement au m\xEAme que dire '11 est un facteur de 176'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 181 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (181 \xD7 1 = 181) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 181, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (181 \xD7 1 = 181) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 784, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 28 pour 784) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 21 et 28 est 84, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (588).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 21 et 28), leur PPCM (84) sera plus petit que leur produit (588)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1300 + 55n' de L\xE9o, le 1300 repr\xE9sente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1300 + 55n' signifie que L\xE9o gagne 1300 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1300 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (55n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '155n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '155n' indique que Mia poss\xE9dait 155 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '155 + ...'. Le 'n' indique une multiplication (155 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1300 points de retard au d\xE9part, la progression de 155 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (155) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (55), l'\xE9cart initial de 1300 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1300 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (155 contre 55), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 3 de L\xE9o, le calcul correct est 1300 + (55 \xD7 3), ce qui donne un score de 1465.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1300 + 55n en rempla\xE7ant 'n' par 3." },
              { "value": "On obtient le score total de L\xE9o au niveau 3 en multipliant simplement son score de d\xE9part (1300) par 3.", "true": false, "explanation": "Faux. La base (1300) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (55) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '155n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 155.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 155." },
              { "value": "Le fait de gagner 155 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 155.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var19",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '182 est un multiple de 13' revient exactement au m\xEAme que dire '13 est un facteur de 182'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 191 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (191 \xD7 1 = 191) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 191, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (191 \xD7 1 = 191) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 841, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 29 pour 841) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 24 et 36 est 72, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (864).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 24 et 36), leur PPCM (72) sera plus petit que leur produit (864)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1350 + 65n' de L\xE9o, le 1350 repr\xE9sente un score de base fixe, et 65n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1350 + 65n' signifie que L\xE9o gagne 1350 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1350 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (65n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '165n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '165n' indique que Mia poss\xE9dait 165 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '165 + ...'. Le 'n' indique une multiplication (165 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1350 points de retard au d\xE9part, la progression de 165 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (165) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (65), l'\xE9cart initial de 1350 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1350 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (165 contre 65), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 5 de L\xE9o, le calcul correct est 1350 + (65 \xD7 5), ce qui donne un score de 1675.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1350 + 65n en rempla\xE7ant 'n' par 5." },
              { "value": "On obtient le score total de L\xE9o au niveau 5 en multipliant simplement son score de d\xE9part (1350) par 5.", "true": false, "explanation": "Faux. La base (1350) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (65) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '165n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 165.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 165." },
              { "value": "Le fait de gagner 165 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 165.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var20",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '195 est un multiple de 15' revient exactement au m\xEAme que dire '15 est un facteur de 195'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 193 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (193 \xD7 1 = 193) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 193, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (193 \xD7 1 = 193) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 900, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 30 pour 900) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 25 et 35 est 175, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (875).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 25 et 35), leur PPCM (175) sera plus petit que leur produit (875)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1400 + 75n' de L\xE9o, le 1400 repr\xE9sente un score de base fixe, et 75n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1400 + 75n' signifie que L\xE9o gagne 1400 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1400 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (75n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '175n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '175n' indique que Mia poss\xE9dait 175 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '175 + ...'. Le 'n' indique une multiplication (175 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1400 points de retard au d\xE9part, la progression de 175 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (175) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (75), l'\xE9cart initial de 1400 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1400 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (175 contre 75), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 6 de L\xE9o, le calcul correct est 1400 + (75 \xD7 6), ce qui donne un score de 1850.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1400 + 75n en rempla\xE7ant 'n' par 6." },
              { "value": "On obtient le score total de L\xE9o au niveau 6 en multipliant simplement son score de d\xE9part (1400) par 6.", "true": false, "explanation": "Faux. La base (1400) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (75) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '175n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 175.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 175." },
              { "value": "Le fait de gagner 175 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 175.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var21",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '204 est un multiple de 12' revient exactement au m\xEAme que dire '12 est un facteur de 204'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 197 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (197 \xD7 1 = 197) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 197, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (197 \xD7 1 = 197) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 961, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 31 pour 961) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 15 et 35 est 105, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (525).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 15 et 35), leur PPCM (105) sera plus petit que leur produit (525)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1450 + 15n' de L\xE9o, le 1450 repr\xE9sente un score de base fixe, et 15n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1450 + 15n' signifie que L\xE9o gagne 1450 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1450 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (15n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '115n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '115n' indique que Mia poss\xE9dait 115 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1450 points de retard au d\xE9part, la progression de 115 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (15), l'\xE9cart initial de 1450 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1450 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (115 contre 15), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 9 de L\xE9o, le calcul correct est 1450 + (15 \xD7 9), ce qui donne un score de 1585.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1450 + 15n en rempla\xE7ant 'n' par 9." },
              { "value": "On obtient le score total de L\xE9o au niveau 9 en multipliant simplement son score de d\xE9part (1450) par 9.", "true": false, "explanation": "Faux. La base (1450) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (15) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '115n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 115." },
              { "value": "Le fait de gagner 115 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var22",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '210 est un multiple de 14' revient exactement au m\xEAme que dire '14 est un facteur de 210'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 199 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (199 \xD7 1 = 199) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 199, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (199 \xD7 1 = 199) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1024, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 32 pour 1024) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 18 et 24 est 72, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (432).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 18 et 24), leur PPCM (72) sera plus petit que leur produit (432)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1500 + 25n' de L\xE9o, le 1500 repr\xE9sente un score de base fixe, et 25n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1500 + 25n' signifie que L\xE9o gagne 1500 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1500 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (25n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '125n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '125n' indique que Mia poss\xE9dait 125 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '125 + ...'. Le 'n' indique une multiplication (125 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1500 points de retard au d\xE9part, la progression de 125 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (125) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (25), l'\xE9cart initial de 1500 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1500 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (125 contre 25), l'\xE9cart se r\xE9duit de 100 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 4 de L\xE9o, le calcul correct est 1500 + (25 \xD7 4), ce qui donne un score de 1600.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1500 + 25n en rempla\xE7ant 'n' par 4." },
              { "value": "On obtient le score total de L\xE9o au niveau 4 en multipliant simplement son score de d\xE9part (1500) par 4.", "true": false, "explanation": "Faux. La base (1500) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (25) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '125n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 125.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 125." },
              { "value": "Le fait de gagner 125 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 125.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var23",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '216 est un multiple de 18' revient exactement au m\xEAme que dire '18 est un facteur de 216'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 211 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (211 \xD7 1 = 211) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 211, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (211 \xD7 1 = 211) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1089, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 33 pour 1089) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 22 et 33 est 66, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (726).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 22 et 33), leur PPCM (66) sera plus petit que leur produit (726)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1550 + 30n' de L\xE9o, le 1550 repr\xE9sente un score de base fixe, et 30n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1550 + 30n' signifie que L\xE9o gagne 1550 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1550 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (30n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '150n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '150n' indique que Mia poss\xE9dait 150 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '150 + ...'. Le 'n' indique une multiplication (150 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1550 points de retard au d\xE9part, la progression de 150 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (150) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (30), l'\xE9cart initial de 1550 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1550 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (150 contre 30), l'\xE9cart se r\xE9duit de 120 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 5 de L\xE9o, le calcul correct est 1550 + (30 \xD7 5), ce qui donne un score de 1700.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1550 + 30n en rempla\xE7ant 'n' par 5." },
              { "value": "On obtient le score total de L\xE9o au niveau 5 en multipliant simplement son score de d\xE9part (1550) par 5.", "true": false, "explanation": "Faux. La base (1550) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (30) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '150n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 150.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 150." },
              { "value": "Le fait de gagner 150 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 150.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var24",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '225 est un multiple de 15' revient exactement au m\xEAme que dire '15 est un facteur de 225'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 223 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (223 \xD7 1 = 223) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 223, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (223 \xD7 1 = 223) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1156, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 34 pour 1156) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 16 et 20 est 80, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (320).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 16 et 20), leur PPCM (80) sera plus petit que leur produit (320)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1600 + 40n' de L\xE9o, le 1600 repr\xE9sente un score de base fixe, et 40n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1600 + 40n' signifie que L\xE9o gagne 1600 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1600 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (40n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '160n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '160n' indique que Mia poss\xE9dait 160 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '160 + ...'. Le 'n' indique une multiplication (160 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1600 points de retard au d\xE9part, la progression de 160 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (160) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (40), l'\xE9cart initial de 1600 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1600 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (160 contre 40), l'\xE9cart se r\xE9duit de 120 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 7 de L\xE9o, le calcul correct est 1600 + (40 \xD7 7), ce qui donne un score de 1880.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1600 + 40n en rempla\xE7ant 'n' par 7." },
              { "value": "On obtient le score total de L\xE9o au niveau 7 en multipliant simplement son score de d\xE9part (1600) par 7.", "true": false, "explanation": "Faux. La base (1600) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (40) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '160n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 160.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 160." },
              { "value": "Le fait de gagner 160 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 160.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var25",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '234 est un multiple de 13' revient exactement au m\xEAme que dire '13 est un facteur de 234'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 227 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (227 \xD7 1 = 227) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 227, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (227 \xD7 1 = 227) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1225, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 35 pour 1225) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 20 et 25 est 100, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (500).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 20 et 25), leur PPCM (100) sera plus petit que leur produit (500)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1650 + 50n' de L\xE9o, le 1650 repr\xE9sente un score de base fixe, et 50n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1650 + 50n' signifie que L\xE9o gagne 1650 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1650 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (50n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '170n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '170n' indique que Mia poss\xE9dait 170 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '170 + ...'. Le 'n' indique une multiplication (170 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1650 points de retard au d\xE9part, la progression de 170 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (170) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (50), l'\xE9cart initial de 1650 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1650 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (170 contre 50), l'\xE9cart se r\xE9duit de 120 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 8 de L\xE9o, le calcul correct est 1650 + (50 \xD7 8), ce qui donne un score de 2050.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1650 + 50n en rempla\xE7ant 'n' par 8." },
              { "value": "On obtient le score total de L\xE9o au niveau 8 en multipliant simplement son score de d\xE9part (1650) par 8.", "true": false, "explanation": "Faux. La base (1650) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (50) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '170n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 170.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 170." },
              { "value": "Le fait de gagner 170 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 170.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var26",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '240 est un multiple de 16' revient exactement au m\xEAme que dire '16 est un facteur de 240'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 229 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (229 \xD7 1 = 229) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 229, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (229 \xD7 1 = 229) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1296, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 36 pour 1296) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 12 et 16 est 48, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (192).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 12 et 16), leur PPCM (48) sera plus petit que leur produit (192)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1700 + 60n' de L\xE9o, le 1700 repr\xE9sente un score de base fixe, et 60n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1700 + 60n' signifie que L\xE9o gagne 1700 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1700 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (60n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '180n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '180n' indique que Mia poss\xE9dait 180 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '180 + ...'. Le 'n' indique une multiplication (180 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1700 points de retard au d\xE9part, la progression de 180 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (180) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (60), l'\xE9cart initial de 1700 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1700 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (180 contre 60), l'\xE9cart se r\xE9duit de 120 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 3 de L\xE9o, le calcul correct est 1700 + (60 \xD7 3), ce qui donne un score de 1880.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1700 + 60n en rempla\xE7ant 'n' par 3." },
              { "value": "On obtient le score total de L\xE9o au niveau 3 en multipliant simplement son score de d\xE9part (1700) par 3.", "true": false, "explanation": "Faux. La base (1700) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (60) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '180n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 180.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 180." },
              { "value": "Le fait de gagner 180 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 180.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var27",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '252 est un multiple de 14' revient exactement au m\xEAme que dire '14 est un facteur de 252'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 233 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (233 \xD7 1 = 233) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 233, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (233 \xD7 1 = 233) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1369, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 37 pour 1369) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 14 et 35 est 70, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (490).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 14 et 35), leur PPCM (70) sera plus petit que leur produit (490)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1750 + 70n' de L\xE9o, le 1750 repr\xE9sente un score de base fixe, et 70n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1750 + 70n' signifie que L\xE9o gagne 1750 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1750 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (70n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '190n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '190n' indique que Mia poss\xE9dait 190 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '190 + ...'. Le 'n' indique une multiplication (190 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1750 points de retard au d\xE9part, la progression de 190 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (190) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (70), l'\xE9cart initial de 1750 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1750 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (190 contre 70), l'\xE9cart se r\xE9duit de 120 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 6 de L\xE9o, le calcul correct est 1750 + (70 \xD7 6), ce qui donne un score de 2170.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1750 + 70n en rempla\xE7ant 'n' par 6." },
              { "value": "On obtient le score total de L\xE9o au niveau 6 en multipliant simplement son score de d\xE9part (1750) par 6.", "true": false, "explanation": "Faux. La base (1750) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (70) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '190n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 190.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 190." },
              { "value": "Le fait de gagner 190 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 190.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var28",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '264 est un multiple de 22' revient exactement au m\xEAme que dire '22 est un facteur de 264'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 239 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (239 \xD7 1 = 239) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 239, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (239 \xD7 1 = 239) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1444, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 38 pour 1444) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 24 et 30 est 120, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (720).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 24 et 30), leur PPCM (120) sera plus petit que leur produit (720)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1800 + 80n' de L\xE9o, le 1800 repr\xE9sente un score de base fixe, et 80n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1800 + 80n' signifie que L\xE9o gagne 1800 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1800 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (80n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '200n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '200n' indique que Mia poss\xE9dait 200 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '200 + ...'. Le 'n' indique une multiplication (200 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1800 points de retard au d\xE9part, la progression de 200 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (200) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (80), l'\xE9cart initial de 1800 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1800 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (200 contre 80), l'\xE9cart se r\xE9duit de 120 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 4 de L\xE9o, le calcul correct est 1800 + (80 \xD7 4), ce qui donne un score de 2120.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1800 + 80n en rempla\xE7ant 'n' par 4." },
              { "value": "On obtient le score total de L\xE9o au niveau 4 en multipliant simplement son score de d\xE9part (1800) par 4.", "true": false, "explanation": "Faux. La base (1800) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (80) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '200n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 200.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 200." },
              { "value": "Le fait de gagner 200 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 200.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var29",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '275 est un multiple de 11' revient exactement au m\xEAme que dire '11 est un facteur de 275'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 241 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (241 \xD7 1 = 241) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 241, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (241 \xD7 1 = 241) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1521, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 39 pour 1521) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 26 et 39 est 78, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (1014).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 26 et 39), leur PPCM (78) sera plus petit que leur produit (1014)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1850 + 90n' de L\xE9o, le 1850 repr\xE9sente un score de base fixe, et 90n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1850 + 90n' signifie que L\xE9o gagne 1850 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1850 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (90n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '210n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '210n' indique que Mia poss\xE9dait 210 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '210 + ...'. Le 'n' indique une multiplication (210 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1850 points de retard au d\xE9part, la progression de 210 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (210) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (90), l'\xE9cart initial de 1850 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1850 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (210 contre 90), l'\xE9cart se r\xE9duit de 120 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 5 de L\xE9o, le calcul correct est 1850 + (90 \xD7 5), ce qui donne un score de 2300.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1850 + 90n en rempla\xE7ant 'n' par 5." },
              { "value": "On obtient le score total de L\xE9o au niveau 5 en multipliant simplement son score de d\xE9part (1850) par 5.", "true": false, "explanation": "Faux. La base (1850) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (90) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '210n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 210.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 210." },
              { "value": "Le fait de gagner 210 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 210.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      {
        "type": 0 /* challenge */,
        "id": "challenge-multiples-facteurs-v8-var30",
        "name": "D\xE9fi Multiples et Facteurs \u2014 Logique et Th\xE9orie",
        "topScore": "0",
        "questionBlocks": {
          "1": {
            "name": "Niveau 4 : Singularit\xE9s des Premiers et Compos\xE9s",
            "questions": [
              { "value": "Un nombre premier ne peut jamais \xEAtre le r\xE9sultat d'une multiplication de deux nombres sup\xE9rieurs \xE0 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'\xE9crire comme produit de deux facteurs sup\xE9rieurs \xE0 1, il est compos\xE9 \u2014 pas premier. (Cours p.152)" },
              { "value": "La factorisation premi\xE8re d'un nombre compos\xE9 contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par d\xE9finition, un nombre compos\xE9 a plus de deux diviseurs \u2014 sa factorisation premi\xE8re contient donc au moins deux facteurs. (Cours p.152)" },
              { "value": "Dans un arbre de facteurs, on peut encercler un nombre compos\xE9 pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre compos\xE9 doit obligatoirement \xEAtre d\xE9compos\xE9 davantage. (Cours p.153)" },
              { "value": "La factorisation premi\xE8re est le produit de tous les nombres encercl\xE9s dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encercl\xE9s sont tous les facteurs premiers \u2014 leur produit donne la factorisation premi\xE8re. (Cours p.153)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, les nombres sur les c\xF4t\xE9s et en haut forment ensemble la factorisation premi\xE8re.", "true": true, "explanation": "Vrai. Le cours pr\xE9cise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
              { "value": "Dans la m\xE9thode de l'\xE9chelle, on continue de diviser m\xEAme quand le quotient est d\xE9j\xE0 un nombre premier.", "true": false, "explanation": "Faux. On s'arr\xEAte pr\xE9cis\xE9ment quand le quotient est premier. C'est le signal que la d\xE9composition est termin\xE9e. (Cours p.155)" },
              { "value": "Le PPCM de deux nombres est forc\xE9ment un multiple commun \xE0 ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa d\xE9finition m\xEAme : le Plus Petit Multiple Commun est un multiple partag\xE9 par les deux nombres. (Cours p.157)" },
              { "value": "Dans la m\xE9thode des facteurs premiers, un facteur qui n'appara\xEEt que dans un seul des deux nombres est ignor\xE9 dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs \u2014 communs ou non \u2014 sont inclus dans le PPCM. Seuls les facteurs communs sont compt\xE9s une fois au lieu de deux. (Cours p.158)" },
              { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est d\xE9j\xE0 un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
              { "value": "La m\xE9thode de liste et la m\xE9thode des facteurs premiers peuvent donner des PPCM diff\xE9rents pour les m\xEAmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique \u2014 quelle que soit la m\xE9thode utilis\xE9e, le r\xE9sultat est toujours identique. (Cours p.157-158)" }
            ]
          },
          "2": {
            "name": "Bonus 1 : Interactions Math\xE9matiques",
            "questions": [
              { "value": "Affirmer que '288 est un multiple de 12' revient exactement au m\xEAme que dire '12 est un facteur de 288'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) d\xE9crivent la m\xEAme relation dans un sens de lecture oppos\xE9." },
              { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien math\xE9matique de r\xE9ciprocit\xE9 entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la m\xEAme pi\xE8ce liant une multiplication et une division exacte." },
              { "value": "Le nombre 251 est la preuve qu'on peut \xEAtre dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (251 \xD7 1 = 251) est le nombre lui-m\xEAme." },
              { "value": "D\xE8s qu'un nombre est identifi\xE9 comme un multiple de 251, il est obligatoirement un nombre compos\xE9.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (251 \xD7 1 = 251) qui reste un nombre premier." },
              { "value": "Les carr\xE9s parfaits, comme 1600, sont les seuls nombres \xE0 poss\xE9der une quantit\xE9 impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carr\xE9e d'un carr\xE9 parfait (ex: 40 pour 1600) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
              { "value": "Les carr\xE9s parfaits respectent la r\xE8gle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carr\xE9s parfaits sont l'unique exception \xE0 cette r\xE8gle math\xE9matique des paires." },
              { "value": "Le Plus Petit Commun Multiple (PPCM) de 30 et 45 est 90, ce qui prouve qu'il n'est pas toujours \xE9gal \xE0 leur multiplication directe (1350).", "true": true, "explanation": "Vrai. Cet exemple d\xE9montre parfaitement que multiplier les deux nombres n'est pas la r\xE8gle universelle." },
              { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule m\xE9thode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 30 et 45), leur PPCM (90) sera plus petit que leur produit (1350)." }
            ]
          },
          "3": {
            "name": "Bonus 2 : Alg\xE8bre (Les scores de L\xE9o et Mia)",
            "questions": [
              { "value": "Dans la formule '1900 + 15n' de L\xE9o, le 1900 repr\xE9sente un score de base fixe, et 15n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette \xE9criture alg\xE9brique : un capital auquel on ajoute une progression." },
              { "value": "L'\xE9quation '1900 + 15n' signifie que L\xE9o gagne 1900 points \xE0 chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1900 est une constante, c'est son score de d\xE9part. Les points gagn\xE9s par niveau sont la variable (15n)." },
              { "value": "L'absence de nombre isol\xE9 dans la formule '135n' de Mia confirme alg\xE9briquement qu'elle a d\xE9marr\xE9 la partie \xE0 z\xE9ro point.", "true": true, "explanation": "Vrai. C'est la traduction alg\xE9brique parfaite d'un d\xE9part \xE0 z\xE9ro." },
              { "value": "La formule '135n' indique que Mia poss\xE9dait 135 points d'avance au tout d\xE9but du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'\xE9quation s'\xE9crirait '135 + ...'. Le 'n' indique une multiplication (135 fois le nombre de niveaux)." },
              { "value": "M\xEAme avec 1900 points de retard au d\xE9part, la progression de 135 points par niveau de Mia lui permettra de d\xE9passer L\xE9o.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (135) \xE9tant bien sup\xE9rieure \xE0 celle de L\xE9o (15), l'\xE9cart initial de 1900 points sera in\xE9vitablement combl\xE9." },
              { "value": "L'avance initiale de 1900 points de L\xE9o est math\xE9matiquement impossible \xE0 rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain sup\xE9rieur (135 contre 15), l'\xE9cart se r\xE9duit de 120 points \xE0 chaque niveau. Mia finira par gagner." },
              { "value": "Pour le niveau 9 de L\xE9o, le calcul correct est 1900 + (15 \xD7 9), ce qui donne un score de 2035.", "true": true, "explanation": "Vrai. On applique strictement la formule alg\xE9brique : 1900 + 15n en rempla\xE7ant 'n' par 9." },
              { "value": "On obtient le score total de L\xE9o au niveau 9 en multipliant simplement son score de d\xE9part (1900) par 9.", "true": false, "explanation": "Faux. La base (1900) est une constante, elle ne doit pas \xEAtre multipli\xE9e. Seule la variable (15) est multipli\xE9e par les niveaux." },
              { "value": "Puisque sa formule est '135n' sans constante ajout\xE9e, tous les scores de Mia seront de parfaits multiples de 135.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle r\xE9cite en fait alg\xE9briquement la table des multiples de 135." },
              { "value": "Le fait de gagner 135 points par niveau emp\xEAchera les scores de Mia d'\xEAtre de vrais multiples de 135.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
            ]
          },
          "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
        }
      },
      //challenge end
      {
        type: 1 /* form */,
        id: 1 /* golem2 */.toString(),
        questionIndex: 0,
        formBlocks: [
          // Soustractions simples
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "9 \u2212 4 = ?",
            answer: "5",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "9 \u2212 3 = ?",
            answer: "6",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "8 \u2212 0 = ?",
            answer: "8",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "2 \u2212 0 = ?",
            answer: "2",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "45 \u2212 21 = ?",
            answer: "24",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "38 \u2212 16 = ?",
            answer: "22",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "85 \u2212 52 = ?",
            answer: "33",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "99 \u2212 47 = ?",
            answer: "52",
            validated: false
          },
          // Soustractions à 3 chiffres
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "268 \u2212 106 = ?",
            answer: "162",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "493 \u2212 370 = ?",
            answer: "123",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "75 \u2212 47 = ?",
            answer: "28",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "63 \u2212 59 = ?",
            answer: "4",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "461 \u2212 239 = ?",
            answer: "222",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "486 \u2212 257 = ?",
            answer: "229",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "525 \u2212 179 = ?",
            answer: "346",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "542 \u2212 288 = ?",
            answer: "254",
            validated: false
          },
          // Grands nombres
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "6318 \u2212 2799 = ?",
            answer: "3519",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "8153 \u2212 3978 = ?",
            answer: "4175",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "2150 \u2212 964 = ?",
            answer: "1186",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "4245 \u2212 899 = ?",
            answer: "3346",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "5946 \u2212 4625 = ?",
            answer: "1321",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "7775 \u2212 3251 = ?",
            answer: "4524",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "43650 \u2212 8982 = ?",
            answer: "34668",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "35162 \u2212 7885 = ?",
            answer: "27277",
            validated: false
          },
          // Pratique mixte
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "76 \u2212 47 = ?",
            answer: "29",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "91 \u2212 53 = ?",
            answer: "38",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "256 \u2212 184 = ?",
            answer: "72",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "305 \u2212 262 = ?",
            answer: "43",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "2015 \u2212 1993 = ?",
            answer: "22",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "2020 \u2212 1984 = ?",
            answer: "36",
            validated: false
          },
          // Phrases → calcul
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "La diff\xE9rence de 10 et 3 = ?",
            answer: "7",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "La diff\xE9rence de 12 et 8 = ?",
            answer: "4",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Soustraire 28 de 75 = ?",
            answer: "47",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Soustraire 59 de 81 = ?",
            answer: "22",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "13 de moins que 41 = ?",
            answer: "28",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "15 de moins que 19 = ?",
            answer: "4",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "La diff\xE9rence de 100 et 76 = ?",
            answer: "24",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "La diff\xE9rence de 1000 et 945 = ?",
            answer: "55",
            validated: false
          },
          // Problèmes concrets
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Las Vegas : 80\xB0 le jour, 63\xB0 la nuit. Quelle est la diff\xE9rence ? = ?",
            answer: "17",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Phoenix : 97\xB0 le jour, 73\xB0 la nuit. Quelle est la diff\xE9rence ? = ?",
            answer: "24",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "V\xE9lo \xE0 399$, prix normal 650$. Quelle est la remise ? = ?",
            answer: "251",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Matelas \xE0 755$, prix normal 1600$. Quelle est la remise ? = ?",
            answer: "845",
            validated: false
          }
        ]
      },
      null,
      null,
      null,
      null,
      {
        type: 0 /* challenge */,
        id: "challenge-soustraction-entiers-01",
        name: "D\xE9fi Soustraction de nombres entiers",
        topScore: "0",
        questionBlocks: {
          1: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 3 > Niveau 1 /4 : Vocabulaire de la soustraction",
            questions: [
              { value: "Le r\xE9sultat d'une soustraction s'appelle une diff\xE9rence.", true: true, explanation: "Dans a \u2212 b = c, c est appel\xE9 la diff\xE9rence. C'est le terme standard pour d\xE9signer le r\xE9sultat d'une soustraction." },
              { value: "Dans 18 \u2212 16, le nombre 18 s'appelle le soustracteur.", true: false, explanation: "18 est le minuende (le nombre dont on soustrait). 16 est le soustracteur (ou subtrahend). La diff\xE9rence est le r\xE9sultat." },
              { value: "Le signe \u2212 se lit \xAB moins \xBB.", true: true, explanation: "Le symbole \u2212 est le signe de la soustraction et se lit \xAB moins \xBB : 15 \u2212 9 se lit \xAB quinze moins neuf \xBB." },
              { value: "\xAB La diff\xE9rence de 10 et 3 \xBB est une fa\xE7on de dire 10 \u2212 3.", true: true, explanation: "\xAB La diff\xE9rence de a et b \xBB est la traduction directe de a \u2212 b." }
            ]
          },
          2: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 3 > Niveau 2 /4 : Lien entre addition et soustraction",
            questions: [
              { value: "Soustraire une valeur est \xE9quivalent \xE0 additionner son oppos\xE9.", true: true, explanation: "a \u2212 b = a + (\u2212b). C'est pourquoi on peut toujours v\xE9rifier une soustraction en faisant l'addition inverse." },
              { value: "On peut v\xE9rifier une soustraction en faisant une addition.", true: true, explanation: "Si a \u2212 b = c, alors c + b = a. L'addition et la soustraction sont des op\xE9rations inverses l'une de l'autre." },
              { value: "La soustraction est l'op\xE9ration inverse de l'addition.", true: true, explanation: "Addition et soustraction se \xAB d\xE9font \xBB mutuellement : (a + b) \u2212 b = a et (a \u2212 b) + b = a." },
              { value: "La soustraction est commutative : a \u2212 b = b \u2212 a.", true: false, explanation: "La soustraction n'est pas commutative : 9 \u2212 4 = 5, mais 4 \u2212 9 \u2260 5. L'ordre des termes change le r\xE9sultat." }
            ]
          },
          3: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 3 > Niveau 3 /4 : Propri\xE9t\xE9s de la soustraction",
            questions: [
              { value: "a \u2212 0 = a pour tout entier naturel a.", true: true, explanation: "Soustraire 0 ne change pas la valeur d'un nombre. C'est analogue \xE0 l'identit\xE9 additive." },
              { value: "0 \u2212 a = a pour tout entier naturel a.", true: false, explanation: "0 \u2212 a = \u2212a, pas a. Pour les entiers naturels, soustraire un nombre \xE0 0 donne un r\xE9sultat n\xE9gatif, qui sort de l'ensemble." },
              { value: "a \u2212 a = 0 pour tout entier naturel a.", true: true, explanation: "Tout nombre soustrait \xE0 lui-m\xEAme donne 0. C'est la d\xE9finition de l'inverse additif." },
              { value: "La soustraction de deux entiers naturels est toujours un entier naturel.", true: false, explanation: "Faux : 4 \u2212 9 donne un r\xE9sultat n\xE9gatif, qui n'est pas un entier naturel. L'ensemble des entiers naturels n'est pas stable par soustraction." }
            ]
          },
          4: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 3 > Niveau 4 /4 : Traduction de phrases en expressions",
            questions: [
              { value: "\xAB Soustraire 6 de 9 \xBB se traduit par 9 \u2212 6.", true: true, explanation: "\xAB Soustraire b de a \xBB signifie a \u2212 b. Ici, on soustrait 6 de 9, soit 9 \u2212 6." },
              { value: "\xAB Soustraire 6 de 9 \xBB se traduit par 6 \u2212 9.", true: false, explanation: "\xAB Soustraire b de a \xBB signifie a \u2212 b, pas b \u2212 a. La bonne traduction est 9 \u2212 6, pas 6 \u2212 9." },
              { value: "\xAB 37 diminu\xE9 de 24 \xBB se traduit par 37 \u2212 24.", true: true, explanation: "\xAB a diminu\xE9 de b \xBB signifie qu'on retire b de a : a \u2212 b = 37 \u2212 24." },
              { value: "\xAB 13 de moins que 41 \xBB se traduit par 41 \u2212 13.", true: true, explanation: "\xAB b de moins que a \xBB signifie a \u2212 b. Ici, 41 est la r\xE9f\xE9rence, on lui enl\xE8ve 13 : 41 \u2212 13." },
              { value: "\xAB 15 de moins que 4 \xBB se traduit par 15 \u2212 4.", true: false, explanation: "\xAB b de moins que a \xBB signifie a \u2212 b, pas b \u2212 a. La bonne traduction est 4 \u2212 15." }
            ]
          },
          5: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 3 > Bonus 1 : Sens concret de la soustraction",
            questions: [
              { value: "La soustraction permet de trouver la diff\xE9rence entre deux quantit\xE9s.", true: true, explanation: "C'est le sens fondamental : soustraire permet de mesurer l'\xE9cart entre deux valeurs." },
              { value: "La soustraction permet de trouver ce qu'il manque pour atteindre un total.", true: true, explanation: "Par exemple, si John a 685 $ et veut 840 $, il calcule 840 \u2212 685 pour savoir ce qu'il manque." },
              { value: "Conna\xEEtre les tables d'addition suffit pour effectuer des soustractions.", true: true, explanation: "Puisque la soustraction est l'inverse de l'addition, conna\xEEtre a + b = c permet de d\xE9duire c \u2212 b = a et c \u2212 a = b." }
            ]
          },
          6: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 3 > Bonus 2 : Pi\xE8ges fr\xE9quents",
            questions: [
              { value: "\xAB La diff\xE9rence de 18 et 7 \xBB donne le m\xEAme r\xE9sultat que \xAB la diff\xE9rence de 7 et 18 \xBB.", true: false, explanation: "La diff\xE9rence n'est pas commutative : 18 \u2212 7 = 11, mais 7 \u2212 18 donne un r\xE9sultat n\xE9gatif. Les deux expressions ne sont pas \xE9quivalentes." },
              { value: "\xAB 28 de moins que 75 \xBB est la m\xEAme chose que \xAB 75 moins 28 \xBB.", true: true, explanation: "\xAB b de moins que a \xBB = a \u2212 b. Donc \xAB 28 de moins que 75 \xBB = 75 \u2212 28, ce qui est bien \xAB 75 moins 28 \xBB." },
              { value: "Une soustraction peut toujours \xEAtre reformul\xE9e comme une addition.", true: true, explanation: "a \u2212 b = a + (\u2212b). Toute soustraction peut s'\xE9crire comme l'addition de l'oppos\xE9 du soustracteur." }
            ]
          }
        },
        answeredQuestions: {
          1: { name: "Vocabulaire de la soustraction", questions: [] },
          2: { name: "Lien entre addition et soustraction", questions: [] },
          3: { name: "Propri\xE9t\xE9s de la soustraction", questions: [] },
          4: { name: "Traduction de phrases en expressions", questions: [] },
          5: { name: "Sens concret de la soustraction", questions: [] },
          6: { name: "Pi\xE8ges fr\xE9quents", questions: [] }
        }
      },
      {
        type: 1 /* form */,
        id: 1 /* golem2 */.toString(),
        questionIndex: 0,
        formBlocks: [
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "0 + 13 = ?",
            answer: "13",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "13 + 0 = ?",
            answer: "13",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "45 + 33 = ?",
            answer: "78",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "37 + 22 = ?",
            answer: "59",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "71 + 28 = ?",
            answer: "99",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "43 + 53 = ?",
            answer: "96",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "26 + 59 = ?",
            answer: "85",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "168 + 325 = ?",
            answer: "493",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "584 + 277 = ?",
            answer: "861",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "775 + 369 = ?",
            answer: "1144",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "6358 + 492 = ?",
            answer: "6850",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "9184 + 578 = ?",
            answer: "9762",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "La somme de 13 et 18 = ?",
            answer: "31",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "68 augment\xE9 de 25 = ?",
            answer: "93",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "250 de plus que 599 = ?",
            answer: "849",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Le total de 628 et 77 = ?",
            answer: "705",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "1482 ajout\xE9 \xE0 915 = ?",
            answer: "2397",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Sophia : four (1100$) + micro-onde (250$) + lave-vaisselle (525$) = ?",
            answer: "1875",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Aiden : batte (299$) + casque (35$) + gant (68$) = ?",
            answer: "402",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Ethan : 14 + 19 + 12 + 25 + 68 miles = ?",
            answer: "138",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "5 + 2 = ?",
            /* */
            answer: "7",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "15 + 16 = ?",
            /* */
            answer: "31",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "214 + 642 = ?",
            /* */
            answer: "856",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "438 + 113 = ?",
            /* */
            answer: "551",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "38 + 17 = ?",
            /* */
            answer: "55",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "64 + 78 = ?",
            /* */
            answer: "142",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "247 + 149 = ?",
            /* */
            answer: "396",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "175 + 648 = ?",
            /* */
            answer: "823",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "832 + 199 = ?",
            /* */
            answer: "1031",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "6,118 + 15,990 = ?",
            /* */
            answer: "22108",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "La somme de 12 et 19 = ?",
            /* */
            answer: "31",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "33 augment\xE9 de 49 = ?",
            /* */
            answer: "82",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "115 de plus que 286 = ?",
            /* */
            answer: "401",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "La somme de 90 et 65 = ? (a: 145, b: 155, c: 165 => veuillez renseigner la lettre)",
            /* */
            answer: "b",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Chloe : 19 + 12 + 23 + 29 + 44 bouquets = ?",
            /* */
            answer: "127",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Taille de l'appartement : 238 + 120 + 156 + 196 + 100 + 132 + 225 = ?",
            /* */
            answer: "1167",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Poids total (lbs) : 175 + 192 + 148 + 169 + 205 + 181 + 225 = ?",
            /* */
            answer: "1295",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "P\xE9rim\xE8tre du triangle en 'in' (14 + 12 + 18) = ?",
            /* */
            answer: "44",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "P\xE9rim\xE8tre du rectangle en 'm' (21 + 7 + 21 + 7) = ? (a: 42, b: 56, c: 147 => veuillez renseigner la lettre)",
            /* */
            answer: "b",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Total des ventes de maisons d'Emma : 292,540$ + 505,875$ + 423,699$ = ? (a: 1,222,114$, b: 1,221,114$ => veuillez renseigner la lettre)",
            /* */
            answer: "a",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Calories du d\xE9jeuner de Paulette : salade (320) + sauce (170) + boisson (150) = ?",
            /* */
            answer: "640",
            /* */
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Calories du d\xEEner de Fred : poulet (420) + frites (230) + milkshake (580) = ?",
            /* */
            answer: "1230",
            /* */
            validated: false
          }
        ]
      },
      null,
      null,
      null,
      {
        type: 0 /* challenge */,
        id: "challenge-addition-entiers-01",
        name: "D\xE9fi Addition de nombres entiers",
        topScore: "0",
        questionBlocks: {
          1: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 2 > Niveau 1 /4 : Vocabulaire de l'addition",
            questions: [
              { value: "Le r\xE9sultat d'une addition s'appelle une somme.", true: true, explanation: "Dans a + b = c, c est appel\xE9 la somme. C'est le terme standard pour d\xE9signer le r\xE9sultat d'une addition." },
              { value: "Dans 5 + 2, les nombres 5 et 2 s'appellent des facteurs.", true: false, explanation: "5 et 2 sont des termes (ou addends en anglais), pas des facteurs. Les facteurs appartiennent \xE0 la multiplication." },
              { value: "Le signe + se lit \xAB plus \xBB.", true: true, explanation: "Le symbole + est le signe de l'addition et se lit \xAB plus \xBB : 5 + 2 se lit \xAB cinq plus deux \xBB." },
              { value: "\xAB La somme de 13 et 18 \xBB est une fa\xE7on de dire 13 + 18.", true: true, explanation: "\xAB La somme de a et b \xBB est la traduction en mots de l'expression math\xE9matique a + b." },
              { value: "\xAB 250 de plus que 599 \xBB se traduit par 599 \u2212 250.", true: false, explanation: "\xAB a de plus que b \xBB signifie qu'on ajoute : 250 + 599. Ce n'est pas une soustraction." }
            ]
          },
          2: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 2 > Niveau 2 /4 : Propri\xE9t\xE9 de commutativit\xE9",
            questions: [
              { value: "L'addition est commutative : a + b = b + a.", true: true, explanation: "La commutativit\xE9 signifie que l'ordre des termes ne change pas la somme : 5 + 3 = 3 + 5 = 8." },
              { value: "La commutativit\xE9 s'applique aussi \xE0 la soustraction.", true: false, explanation: "La soustraction n'est pas commutative : 5 \u2212 3 \u2260 3 \u2212 5. Seule l'addition (et la multiplication) est commutative." },
              { value: "8 + 3 = 3 + 8 est un exemple de commutativit\xE9.", true: true, explanation: "Oui, inverser l'ordre des termes sans changer la somme illustre exactement la propri\xE9t\xE9 de commutativit\xE9." }
            ]
          },
          3: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 2 > Niveau 3 /4 : Propri\xE9t\xE9 d'identit\xE9 additive",
            questions: [
              { value: "Ajouter 0 \xE0 un nombre ne change pas ce nombre.", true: true, explanation: "C'est la propri\xE9t\xE9 d'identit\xE9 additive : a + 0 = a pour tout entier a." },
              { value: "0 + 13 = 13 et 13 + 0 = 13 sont tous les deux vrais.", true: true, explanation: "La commutativit\xE9 garantit que les deux sens donnent le m\xEAme r\xE9sultat. L'identit\xE9 additive fonctionne dans les deux sens." },
              { value: "L'\xE9l\xE9ment identit\xE9 de l'addition est 1.", true: false, explanation: "L'\xE9l\xE9ment neutre de l'addition est 0, pas 1. C'est 1 qui est l'\xE9l\xE9ment neutre de la multiplication." }
            ]
          },
          4: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 2 > Niveau 4 /4 : Traduction phrases \u2192 notation",
            questions: [
              { value: "\xAB Augment\xE9 de \xBB indique une addition.", true: true, explanation: "\xAB 68 augment\xE9 de 25 \xBB se traduit par 68 + 25. C'est une des formulations courantes pour d\xE9signer l'addition." },
              { value: "\xAB Le total de \xBB indique une addition.", true: true, explanation: "\xAB Le total de 628 et 77 \xBB se traduit par 628 + 77. \xAB Total \xBB est synonyme de somme." },
              { value: "\xAB Ajout\xE9 \xE0 \xBB indique une soustraction.", true: false, explanation: "\xAB 1 482 ajout\xE9 \xE0 915 \xBB se traduit par 1 482 + 915. \xAB Ajout\xE9 \xE0 \xBB est une formulation de l'addition." },
              { value: "\xAB La somme de \xBB et \xAB le total de \xBB signifient la m\xEAme op\xE9ration.", true: true, explanation: "Ces deux expressions d\xE9signent toutes les deux une addition. Elles sont interchangeables." }
            ]
          },
          5: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 2 > Bonus : Sens de l'addition",
            questions: [
              { value: "L'addition permet de combiner deux quantit\xE9s en une seule.", true: true, explanation: "C'est le sens fondamental de l'addition : r\xE9unir des quantit\xE9s s\xE9par\xE9es pour obtenir un total." },
              { value: "On peut additionner des nombres dans n'importe quel ordre sans changer le r\xE9sultat.", true: true, explanation: "C'est la propri\xE9t\xE9 de commutativit\xE9 : a + b = b + a, l'ordre n'affecte pas la somme." },
              { value: "La somme de deux entiers naturels est toujours un entier naturel.", true: true, explanation: "L'ensemble des entiers naturels est stable par addition : additionner deux entiers naturels donne toujours un entier naturel." }
            ]
          }
        },
        answeredQuestions: {
          1: { name: "Vocabulaire de l'addition", questions: [] },
          2: { name: "Propri\xE9t\xE9 de commutativit\xE9", questions: [] },
          3: { name: "Propri\xE9t\xE9 d'identit\xE9 additive", questions: [] },
          4: { name: "Traduction phrases \u2192 notation", questions: [] },
          5: { name: "Sens de l'addition", questions: [] }
        }
      },
      {
        type: 1 /* form */,
        id: 1 /* golem2 */.toString(),
        questionIndex: 0,
        formBlocks: [
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Quel est l'\xE9l\xE9ment neutre de l'addition ?",
            answer: "0",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Dans 579 601, quel chiffre est \xE0 la position des milliers ?",
            answer: "9",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Dans 398 127, quel chiffre est \xE0 la position des centaines ?",
            answer: "1",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Arrondis 386 \xE0 la dizaine pr\xE8s.",
            answer: "390",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Arrondis 2 931 \xE0 la dizaine pr\xE8s.",
            answer: "2930",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Arrondis 13 748 \xE0 la centaine pr\xE8s.",
            answer: "13700",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Arrondis 163 584 au millier pr\xE8s.",
            answer: "164000",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "\xC9cris en chiffres : \xAB cinq mille neuf cent deux \xBB.",
            answer: "5902",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "\xC9cris en chiffres : \xAB soixante-quatre mille cent quinze \xBB.",
            answer: "64115",
            validated: false
          },
          {
            questionBlockType: 0 /* REGULAR_QUESTION */,
            question: "Arrondis 2 718 782 au million pr\xE8s.",
            answer: "3000000",
            validated: false
          }
        ]
      },
      null,
      null,
      null,
      null,
      {
        type: 0 /* challenge */,
        id: "challenge-nombres-entiers-01",
        name: "D\xE9fi Nombres entiers",
        topScore: "0",
        questionBlocks: {
          1: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 1 > Niveau 1 /4 : Nombres de comptage et entiers naturels",
            questions: [
              { value: "0 est un entier naturel.", true: true, explanation: "Les entiers naturels incluent 0, 1, 2, 3\u2026 Le 0 fait bien partie de cet ensemble." },
              { value: "0 est un nombre de comptage.", true: false, explanation: "Les nombres de comptage commencent \xE0 1 : 1, 2, 3\u2026 Le 0 en est exclu." },
              { value: "1/3 est un entier naturel.", true: false, explanation: "1/3 est une fraction, pas un entier. Les entiers naturels sont 0, 1, 2, 3\u2026 sans fractions ni d\xE9cimaux." }
            ]
          },
          2: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 1 > Niveau 2 /4 : Identifier entiers naturels dans une liste",
            questions: [
              { value: "Dans la liste {0, 4/9, 5, 8, 1, 125}, les nombres de comptage sont 5, 8, 1 et 125.", true: true, explanation: "Le 0 est exclu des nombres de comptage. 4/9 est une fraction. Les quatre entiers strictement positifs sont bien les nombres de comptage." },
              { value: "Dans la liste {0, 1/10, 3, 20.5, 300}, les entiers naturels sont 0, 3 et 300.", true: true, explanation: "1/10 est une fraction et 20.5 est un d\xE9cimal. Seuls 0, 3 et 300 sont des entiers naturels." },
              { value: "Dans la liste {0, 3.9, 50, 221}, tous les \xE9l\xE9ments sont des entiers naturels.", true: false, explanation: "3.9 est un nombre d\xE9cimal, pas un entier. Les entiers naturels de cette liste sont uniquement 0, 50 et 221." }
            ]
          },
          3: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 1 > Niveau 3 /4 : Valeur de position",
            questions: [
              { value: "Dans 579 601, le chiffre 9 est \xE0 la position des milliers.", true: true, explanation: "En lisant de droite \xE0 gauche : 1 (unit\xE9s), 0 (dizaines), 6 (centaines), 9 (milliers). Le 9 est bien \xE0 la position des milliers." },
              { value: "Dans 398 127, le chiffre 1 est \xE0 la position des dizaines.", true: false, explanation: "En d\xE9composant 398 127 : 3 (cent-milliers), 9 (dix-milliers), 8 (milliers), 1 (centaines), 2 (dizaines), 7 (unit\xE9s). Le 1 est aux centaines, pas aux dizaines." },
              { value: "Dans 56 304 379, le chiffre 4 est \xE0 la position des milliers.", true: true, explanation: "En d\xE9composant de droite \xE0 gauche : 9 (unit\xE9s), 7 (dizaines), 3 (centaines), 4 (milliers). Le 4 est bien \xE0 la position des milliers." }
            ]
          },
          4: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 1 > Niveau 4 /4 : Lire et \xE9crire les grands nombres",
            questions: [
              { value: "1 078 s'\xE9crit \xAB mille soixante-dix-huit \xBB.", true: true, explanation: "1 078 = 1 millier + 0 centaine + 7 dizaines + 8 unit\xE9s = mille soixante-dix-huit." },
              { value: "364 510 s'\xE9crit \xAB trois cent soixante-quatre mille cinq cents \xBB.", true: false, explanation: "364 510 = trois cent soixante-quatre mille cinq cent dix. Il ne faut pas oublier le \xAB dix \xBB final." },
              { value: "\xAB trente-cinq mille neuf cent soixante-quinze \xBB s'\xE9crit 35 975.", true: true, explanation: "35 milliers + 9 centaines + 7 dizaines + 5 unit\xE9s = 35 975." },
              { value: "\xAB soixante-quatre mille cent quinze \xBB s'\xE9crit 64 115.", true: true, explanation: "64 milliers + 1 centaine + 1 dizaine + 5 unit\xE9s = 64 115." }
            ]
          },
          5: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 1 > Bonus 1 : Arrondir \xE0 la dizaine pr\xE8s",
            questions: [
              { value: "386 arrondi \xE0 la dizaine pr\xE8s donne 390.", true: true, explanation: "Le chiffre des unit\xE9s est 6 \u2265 5, donc on arrondit \xE0 la dizaine sup\xE9rieure : 390." },
              { value: "2 931 arrondi \xE0 la dizaine pr\xE8s donne 2 940.", true: false, explanation: "Le chiffre des unit\xE9s est 1 < 5, donc on arrondit \xE0 la dizaine inf\xE9rieure : 2 930, pas 2 940." },
              { value: "5 647 arrondi \xE0 la dizaine pr\xE8s donne 5 650.", true: true, explanation: "Le chiffre des unit\xE9s est 7 \u2265 5, donc on arrondit \xE0 la dizaine sup\xE9rieure : 5 650." }
            ]
          },
          6: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 1 > Bonus 2 : Arrondir \xE0 la centaine et au millier pr\xE8s",
            questions: [
              { value: "13 748 arrondi \xE0 la centaine pr\xE8s donne 13 700.", true: true, explanation: "Le chiffre des dizaines est 4 < 5, donc on arrondit \xE0 la centaine inf\xE9rieure : 13 700." },
              { value: "163 584 arrondi au millier pr\xE8s donne 163 000.", true: false, explanation: "Le chiffre des centaines est 5 \u2265 5, donc on arrondit au millier sup\xE9rieur : 164 000, pas 163 000." },
              { value: "2 795 arrondi au millier pr\xE8s donne 3 000.", true: true, explanation: "Le chiffre des centaines est 7 \u2265 5, donc on arrondit au millier sup\xE9rieur : 3 000." }
            ]
          },
          7: {
            name: "Pr\xE9requis > Nombres entiers > Challenge 1 > Bonus 3 : Maths du quotidien",
            questions: [
              { value: "Un ch\xE8que de 24 493 \u20AC s'\xE9crit \xAB vingt-quatre mille quatre cent quatre-vingt-treize euros \xBB.", true: true, explanation: "24 493 = 24 milliers + 4 centaines + 9 dizaines + 3 unit\xE9s = vingt-quatre mille quatre cent quatre-vingt-treize." },
              { value: "La population de Chicago (2 718 782) arrondie au million pr\xE8s donne 3 000 000.", true: true, explanation: "Le chiffre des cent-milliers est 7 \u2265 5, donc on arrondit au million sup\xE9rieur : 3 000 000." },
              { value: "La population de la Chine (1 355 693 544) arrondie aux cent millions donne 1 400 000 000.", true: true, explanation: "Le chiffre des dix-millions est 5 \u2265 5, donc on arrondit au cent-million sup\xE9rieur : 1 400 000 000." }
            ]
          }
        },
        answeredQuestions: {
          1: { name: "Nombres de comptage et entiers naturels", questions: [] },
          2: { name: "Identifier entiers naturels dans une liste", questions: [] },
          3: { name: "Valeur de position", questions: [] },
          4: { name: "Lire et \xE9crire les grands nombres", questions: [] },
          5: { name: "Arrondir \xE0 la dizaine pr\xE8s", questions: [] },
          6: { name: "Arrondir \xE0 la centaine et au millier pr\xE8s", questions: [] },
          7: { name: "Maths du quotidien", questions: [] }
        }
      },
      {
        type: 0 /* challenge */,
        id: "challenge-identite-inverse-01",
        name: "D\xE9fi Identit\xE9 et Inversion",
        topScore: "0",
        questionBlocks: {
          1: {
            name: "Pr\xE9requis > Nombres r\xE9els > Challenge 8 (identit\xE9s) > Niveau 1 /5 : Identit\xE9s additives",
            questions: [
              { value: "a + 0 = a", true: true, explanation: "C'est la d\xE9finition exacte de la propri\xE9t\xE9 d'identit\xE9 additive : ajouter 0 \xE0 tout nombre r\xE9el laisse ce nombre inchang\xE9." },
              { value: "L'identit\xE9 additive est le nombre 0.", true: true, explanation: "0 est l'unique \xE9l\xE9ment neutre de l'addition : il est le seul nombre qui, ajout\xE9 \xE0 a, redonne a." },
              { value: "L'identit\xE9 additive est le nombre 1.", true: false, explanation: "1 est l'identit\xE9 multiplicative, pas additive. L'\xE9l\xE9ment neutre de l'addition est 0." },
              { value: "(\u22126) + 0 = \u22126", true: true, explanation: "La propri\xE9t\xE9 s'applique aussi aux nombres n\xE9gatifs : ajouter 0 ne change pas la valeur." },
              { value: "a + 0 = 0", true: false, explanation: "a + 0 = a, pas 0. L'identit\xE9 additive signifie que le nombre reste inchang\xE9, il ne devient pas 0." }
            ]
          },
          2: {
            name: "Pr\xE9requis > Nombres r\xE9els > Challenge 8 (identit\xE9s) > Niveau 2 /5 : Identit\xE9s multiplicatives",
            questions: [
              { value: "a \xD7 1 = a", true: true, explanation: "C'est la d\xE9finition exacte de la propri\xE9t\xE9 d'identit\xE9 multiplicative : multiplier par 1 laisse tout nombre inchang\xE9." },
              { value: "L'identit\xE9 multiplicative est le nombre 1.", true: true, explanation: "1 est l'unique \xE9l\xE9ment neutre de la multiplication : il est le seul nombre qui, multipli\xE9 par a, redonne a." },
              { value: "L'identit\xE9 multiplicative est le nombre 0.", true: false, explanation: "0 est l'identit\xE9 additive. L'\xE9l\xE9ment neutre de la multiplication est 1." },
              { value: "23 \xD7 1 = 23", true: true, explanation: "La propri\xE9t\xE9 s'applique \xE0 tout nombre r\xE9el, y compris les grands entiers." },
              { value: "a \xD7 1 = 1", true: false, explanation: "a \xD7 1 = a, pas 1. Multiplier par 1 conserve la valeur du nombre, elle ne devient pas 1." }
            ]
          },
          3: {
            name: "Pr\xE9requis > Nombres r\xE9els > Challenge 8 (identit\xE9s) > Niveau 3 /5 : Port\xE9e des propri\xE9t\xE9s d'identit\xE9",
            questions: [
              { value: "Ces propri\xE9t\xE9s s'appliquent \xE0 tous les nombres r\xE9els.", true: true, explanation: "Il n'existe aucune exception : les identit\xE9s additive et multiplicative fonctionnent pour absolument tous les r\xE9els." },
              { value: "Ces propri\xE9t\xE9s s'appliquent aussi aux nombres 0 et 1.", true: true, explanation: "0 et 1 ne sont pas des exceptions : 0 + 0 = 0 et 1 \xD7 1 = 1 sont tous les deux valides." },
              { value: "0 + 0 = 0", true: true, explanation: "La propri\xE9t\xE9 d'identit\xE9 additive appliqu\xE9e \xE0 0 lui-m\xEAme : 0 + 0 = 0, ce qui est correct." },
              { value: "1 \xD7 1 = 1", true: true, explanation: "La propri\xE9t\xE9 d'identit\xE9 multiplicative appliqu\xE9e \xE0 1 lui-m\xEAme : 1 \xD7 1 = 1, ce qui est correct." },
              { value: "L'identit\xE9 additive ne fonctionne pas pour les nombres n\xE9gatifs.", true: false, explanation: "Faux. La propri\xE9t\xE9 vaut pour tous les r\xE9els sans exception, y compris les n\xE9gatifs : (\u22125) + 0 = \u22125." }
            ]
          },
          4: {
            name: "Pr\xE9requis > Nombres r\xE9els > Challenge 8 (identit\xE9s) > Niveau 4 /5 : Inverse additif",
            questions: [
              { value: "a + (\u2212a) = 0", true: true, explanation: "C'est la d\xE9finition de l'inverse additif : l'oppos\xE9 d'un nombre est celui qui, ajout\xE9 \xE0 ce nombre, donne 0." },
              { value: "L'inverse additif de \u22128 est 8.", true: true, explanation: "(\u22128) + 8 = 0. L'oppos\xE9 d'un nombre n\xE9gatif est le nombre positif de m\xEAme valeur absolue." },
              { value: "L'inverse additif de a est not\xE9 \u2212a.", true: true, explanation: "La notation \u2212a d\xE9signe l'oppos\xE9 de a, c'est-\xE0-dire son inverse additif." },
              { value: "L'inverse additif de 5 est 1/5.", true: false, explanation: "1/5 est l'inverse multiplicatif de 5. L'inverse additif (oppos\xE9) de 5 est \u22125." },
              { value: "Tout nombre r\xE9el poss\xE8de un inverse additif.", true: true, explanation: "Pour tout r\xE9el a, son oppos\xE9 \u2212a existe toujours et v\xE9rifie a + (\u2212a) = 0, sans aucune exception." }
            ]
          },
          5: {
            name: "Pr\xE9requis > Nombres r\xE9els > Challenge 8 (identit\xE9s) > Niveau 5 /5 : Inverse multiplicatif",
            questions: [
              { value: "a \xD7 (1/a) = 1", true: true, explanation: "C'est la d\xE9finition de l'inverse multiplicatif : le r\xE9ciproque d'un nombre est celui qui, multipli\xE9 par ce nombre, donne 1." },
              { value: "L'inverse multiplicatif de a est not\xE9 1/a.", true: true, explanation: "La notation 1/a d\xE9signe le r\xE9ciproque de a, c'est-\xE0-dire son inverse multiplicatif." },
              { value: "L'inverse multiplicatif de 0 existe.", true: false, explanation: "L'inverse de 0 n'est pas d\xE9fini car diviser par 0 est impossible. C'est la seule exception \xE0 cette propri\xE9t\xE9." },
              { value: "L'inverse multiplicatif de \u22122/3 est \u22123/2.", true: true, explanation: "(\u22122/3) \xD7 (\u22123/2) = 1. Pour trouver le r\xE9ciproque d'une fraction, on inverse num\xE9rateur et d\xE9nominateur." },
              { value: "Tout nombre r\xE9el poss\xE8de un inverse multiplicatif.", true: false, explanation: "Presque : tous les r\xE9els sauf 0 poss\xE8dent un inverse multiplicatif. 0 est la seule exception." }
            ]
          },
          6: {
            name: "Confusions oppos\xE9 / r\xE9ciproque",
            questions: [
              { value: "L'oppos\xE9 de 3 est \u22123.", true: true, explanation: "3 + (\u22123) = 0. L'oppos\xE9 (inverse additif) de 3 est bien \u22123." },
              { value: "Le r\xE9ciproque de 3 est \u22123.", true: false, explanation: "\u22123 est l'oppos\xE9 de 3, pas son r\xE9ciproque. Le r\xE9ciproque (inverse multiplicatif) de 3 est 1/3." },
              { value: "L'oppos\xE9 et le r\xE9ciproque d'un nombre sont toujours diff\xE9rents.", true: false, explanation: "Pour a = \u22121, l'oppos\xE9 est 1 et le r\xE9ciproque est aussi \u22121. Ce n'est pas syst\xE9matiquement diff\xE9rent." },
              { value: "L'inverse additif de a est 1/a.", true: false, explanation: "1/a est l'inverse multiplicatif. L'inverse additif de a est \u2212a." },
              { value: "Le r\xE9ciproque de 1/4 est 4.", true: true, explanation: "(1/4) \xD7 4 = 1. Pour trouver le r\xE9ciproque d'une fraction, on inverse num\xE9rateur et d\xE9nominateur : 1/(1/4) = 4." }
            ]
          },
          7: {
            name: "Pi\xE8ges fr\xE9quents",
            questions: [
              { value: "L'inverse additif de 0 est 0.", true: true, explanation: "0 + 0 = 0. L'oppos\xE9 de 0 est 0 lui-m\xEAme, ce qui est coh\xE9rent avec la d\xE9finition." },
              { value: "L'identit\xE9 multiplicative fonctionne pour les nombres n\xE9gatifs.", true: true, explanation: "(\u22126) \xD7 1 = \u22126. La propri\xE9t\xE9 vaut pour tous les r\xE9els sans exception, y compris les n\xE9gatifs." },
              { value: "L'inverse multiplicatif de 1 est 1.", true: true, explanation: "1 \xD7 1 = 1. Le r\xE9ciproque de 1 est 1 lui-m\xEAme." },
              { value: "L'inverse multiplicatif de \u22121 est 1.", true: false, explanation: "(\u22121) \xD7 (\u22121) = 1. Le r\xE9ciproque de \u22121 est \u22121 lui-m\xEAme, pas 1." },
              { value: "a + 0 = a est valide m\xEAme si a = 0.", true: true, explanation: "0 + 0 = 0. La propri\xE9t\xE9 d'identit\xE9 additive ne fait aucune exception, m\xEAme pour a = 0." }
            ]
          },
          8: {
            name: "R\xE9visions globales",
            questions: [
              { value: "0 est l'\xE9l\xE9ment neutre de l'addition.", true: true, explanation: "a + 0 = a pour tout r\xE9el a. 0 est l'unique identit\xE9 additive." },
              { value: "1 est l'\xE9l\xE9ment neutre de la multiplication.", true: true, explanation: "a \xD7 1 = a pour tout r\xE9el a. 1 est l'unique identit\xE9 multiplicative." },
              { value: "L'inverse additif annule le nombre en donnant 0.", true: true, explanation: "a + (\u2212a) = 0. L'oppos\xE9 d'un nombre est pr\xE9cis\xE9ment celui qui, ajout\xE9 \xE0 lui, produit l'identit\xE9 additive 0." },
              { value: "L'inverse multiplicatif annule le nombre en donnant 0.", true: false, explanation: "L'inverse multiplicatif donne 1, pas 0. a \xD7 (1/a) = 1. C'est l'identit\xE9 multiplicative qui est 1." },
              { value: "0 est la seule exception \xE0 la propri\xE9t\xE9 d'inverse multiplicatif.", true: true, explanation: "Tous les r\xE9els sauf 0 ont un r\xE9ciproque. 0 est exclu car 1/0 n'est pas d\xE9fini." }
            ]
          }
        },
        answeredQuestions: {
          1: { name: "Identit\xE9 additive", questions: [] },
          2: { name: "Identit\xE9 multiplicative", questions: [] },
          3: { name: "Port\xE9e des propri\xE9t\xE9s d'identit\xE9", questions: [] },
          4: { name: "Inverse additif", questions: [] },
          5: { name: "Inverse multiplicatif", questions: [] },
          6: { name: "Confusions oppos\xE9 / r\xE9ciproque", questions: [] },
          7: { name: "Pi\xE8ges fr\xE9quents", questions: [] },
          8: { name: "R\xE9visions globales", questions: [] }
        }
      },
      {
        type: 0 /* challenge */,
        id: "challenge-statistiques-01",
        name: "D\xE9fi Statistiques et Pourcentages",
        topScore: "0",
        questionBlocks: {
          1: {
            name: "D\xE9finitions fondamentales",
            questions: [
              { value: "Moyenne : somme divis\xE9e par le nombre total.", true: true, explanation: "C'est la d\xE9finition exacte de la moyenne arithm\xE9tique : le total divis\xE9 par l'effectif." },
              { value: "M\xE9diane : valeur centrale des donn\xE9es ordonn\xE9es.", true: true, explanation: "La m\xE9diane est le point milieu qui s\xE9pare une s\xE9rie ordonn\xE9e en deux groupes \xE9gaux." },
              { value: "Pourcentage : proportion sur 10.", true: false, explanation: "Un pourcentage est une proportion calcul\xE9e sur une base de 100, pas de 10." },
              { value: "Mode : valeur la plus fr\xE9quente.", true: true, explanation: "Le mode correspond \xE0 la valeur qui poss\xE8de le plus grand effectif dans une s\xE9rie." },
              { value: "\xC9tendue : plus grande valeur moins la plus petite.", true: true, explanation: "L'\xE9tendue mesure l'\xE9cart total entre les deux extr\xEAmes d'une s\xE9rie de donn\xE9es." }
            ]
          },
          2: {
            name: "R\xE8gles des effectifs pairs et impairs",
            questions: [
              { value: "M\xE9diane (nombre impair) : valeur du milieu.", true: true, explanation: "Avec un effectif impair, la m\xE9diane correspond pr\xE9cis\xE9ment \xE0 la valeur situ\xE9e \xE0 la position centrale." },
              { value: "M\xE9diane (nombre pair) : moyenne des valeurs centrales.", true: true, explanation: "Avec un effectif pair, on calcule la moyenne entre les deux valeurs situ\xE9es au centre pour obtenir la m\xE9diane." },
              { value: "Moyenne : diff\xE9rence entre la plus grande et petite valeur.", true: false, explanation: "Cette d\xE9finition correspond \xE0 l'\xE9tendue, pas \xE0 la moyenne." },
              { value: "Pourcentage : proportion sur 100.", true: true, explanation: "Le mot 'pour cent' signifie litt\xE9ralement une fraction de cent." },
              { value: "\xC9tendue : donne une id\xE9e de la dispersion.", true: true, explanation: "Bien que simple, l'\xE9tendue est le premier indicateur pour voir comment les donn\xE9es sont \xE9tal\xE9es." }
            ]
          },
          3: {
            name: "Utilit\xE9 et calculs",
            questions: [
              { value: "Pourcentages : comparent des fractions de quantit\xE9.", true: true, explanation: "Ils permettent de mettre sur une m\xEAme base (100) des quantit\xE9s initialement diff\xE9rentes pour les comparer." },
              { value: "Pourcentage : se calcule en multipliant par 100.", true: true, explanation: "Le passage d'un ratio d\xE9cimal au pourcentage se fait par une multiplication par 100." },
              { value: "Mode : se calcule en divisant la somme totale.", true: false, explanation: "C'est le calcul de la moyenne. Le mode se trouve par observation des fr\xE9quences." },
              { value: "Moyenne arithm\xE9tique : somme de toutes les valeurs divis\xE9e.", true: true, explanation: "C'est la proc\xE9dure standard pour trouver la valeur moyenne d'un ensemble." },
              { value: "\xC9tendue : valeur centrale des donn\xE9es.", true: false, explanation: "La valeur centrale est la m\xE9diane. L'\xE9tendue est une mesure de l'\xE9cart entre les extr\xEAmes." }
            ]
          },
          4: {
            name: "Pi\xE8ges fr\xE9quents",
            questions: [
              { value: "M\xE9diane : valeur la plus fr\xE9quente.", true: false, explanation: "La valeur la plus fr\xE9quente est le mode. La m\xE9diane est la valeur de position centrale." },
              { value: "\xC9tendue : somme de toutes les valeurs.", true: false, explanation: "L'\xE9tendue est une diff\xE9rence (Max - Min), pas une somme." },
              { value: "Nombre pair : la m\xE9diane moyenne les deux centres.", true: true, explanation: "C'est la m\xE9thode conventionnelle lorsqu'il n'y a pas de valeur centrale unique." },
              { value: "Pourcentage : exprime une proportion sur 100.", true: true, explanation: "C'est la d\xE9finition fondamentale utilis\xE9e en math\xE9matiques et en statistiques." },
              { value: "Mode : valeur du milieu d'un nombre impair.", true: false, explanation: "C'est la m\xE9diane qui occupe cette position. Le mode peut \xEAtre n'importe quelle valeur r\xE9currente." }
            ]
          },
          5: {
            name: "Confusions courantes",
            questions: [
              { value: "Pourcentage : proportion sur 1000.", true: false, explanation: "Une proportion sur 1000 est un 'pour mille' (\u2030), pas un pourcentage." },
              { value: "Nombre impair : la moyenne est au milieu.", true: false, explanation: "La position centrale appartient \xE0 la m\xE9diane. La moyenne d\xE9pend de la valeur num\xE9rique de tous les \xE9l\xE9ments." },
              { value: "\xC9tendue : \xE9cart entre la plus grande et la plus petite valeur.", true: true, explanation: "C'est la mesure de la largeur totale de l'\xE9ventail des donn\xE9es." },
              { value: "Valeur centrale des donn\xE9es ordonn\xE9es : c'est la m\xE9diane.", true: true, explanation: "Une fois les donn\xE9es tri\xE9es, la valeur du milieu est bien la m\xE9diane." },
              { value: "Mode : somme divis\xE9e par le nombre total.", true: false, explanation: "Cette op\xE9ration d\xE9finit la moyenne arithm\xE9tique." }
            ]
          },
          6: {
            name: "Proportions et partages",
            questions: [
              { value: "M\xE9diane : compare des fractions de quantit\xE9.", true: false, explanation: "C'est le r\xF4le des pourcentages. La m\xE9diane indique une position de partage." },
              { value: "Nombre pair : l'\xE9tendue est la moyenne des centres.", true: false, explanation: "Ceci est la m\xE9thode pour trouver la m\xE9diane d'une s\xE9rie paire." },
              { value: "La valeur apparaissant le plus est le mode.", true: true, explanation: "C'est la d\xE9finition m\xEAme du caract\xE8re modal d'une s\xE9rie statistique." },
              { value: "Proportion sur 100 : c'est un pourcentage.", true: true, explanation: "C'est la d\xE9finition standard d'un taux de pourcentage." },
              { value: "Moyenne : somme totale divis\xE9e par le nombre.", true: true, explanation: "Formule classique de la moyenne de n'importe quel groupe de nombres." }
            ]
          },
          7: {
            name: "Dispersion et positions",
            questions: [
              { value: "\xC9tendue : se calcule en multipliant par 100.", true: false, explanation: "La multiplication par 100 sert au calcul du pourcentage, pas de l'\xE9tendue." },
              { value: "Dispersion des donn\xE9es : indiqu\xE9e par l'\xE9tendue.", true: true, explanation: "L'\xE9tendue est l'indicateur de dispersion le plus simple \xE0 calculer." },
              { value: "Nombre impair : l'\xE9tendue est au milieu.", true: false, explanation: "L'\xE9tendue n'est pas une position mais une distance. C'est la m\xE9diane qui est au milieu." },
              { value: "Valeur du milieu (impair) : c'est la m\xE9diane.", true: true, explanation: "D\xE9finition structurelle de la m\xE9diane pour une s\xE9rie \xE0 effectif impair." },
              { value: "Mode : exprime une proportion sur 100.", true: false, explanation: "Le mode est une valeur d'observation, pas un ratio de proportion." }
            ]
          },
          8: {
            name: "Pr\xE9cisions sur la dispersion",
            questions: [
              { value: "Moyenne : indique la dispersion des donn\xE9es.", true: false, explanation: "La moyenne est un indicateur de tendance centrale, pas de dispersion." },
              { value: "M\xE9diane : n\xE9cessite des donn\xE9es ordonn\xE9es.", true: true, explanation: "On ne peut pas identifier le milieu d'une s\xE9rie si les donn\xE9es ne sont pas tri\xE9es." },
              { value: "Mode : diff\xE9rence entre la plus grande et petite valeur.", true: false, explanation: "Ceci d\xE9finit l'\xE9tendue." },
              { value: "Pourcentage : proportion sur 50.", true: false, explanation: "Le pourcentage se r\xE9f\xE8re toujours \xE0 une base de 100." },
              { value: "Moyenne arithm\xE9tique : somme divis\xE9e par le nombre d'\xE9l\xE9ments.", true: true, explanation: "C'est la proc\xE9dure correcte pour obtenir la valeur moyenne d'un ensemble." }
            ]
          },
          9: {
            name: "R\xE9visions globales",
            questions: [
              { value: "Nombre pair : le mode est la moyenne des centres.", true: false, explanation: "C'est la m\xE9diane qui se calcule ainsi. Le mode reste la valeur la plus fr\xE9quente." },
              { value: "Comparer des fractions : utilit\xE9 des pourcentages.", true: true, explanation: "Leur base commune de 100 facilite grandement la comparaison entre diff\xE9rents groupes." },
              { value: "\xC9tendue : valeur la plus fr\xE9quente.", true: false, explanation: "La valeur la plus fr\xE9quente est le mode. L'\xE9tendue est la plage de valeurs (Max-Min)." },
              { value: "M\xE9diane : calculable sans ordonner les donn\xE9es.", true: false, explanation: "L'ordre est indispensable pour identifier physiquement ou math\xE9matiquement le centre." },
              { value: "Fraction multipli\xE9e par 100 : donne souvent un pourcentage.", true: true, explanation: "C'est la transformation classique d'un ratio en forme de pourcentage." }
            ]
          }
        },
        answeredQuestions: {
          1: { name: "D\xE9finitions fondamentales", questions: [] },
          2: { name: "R\xE8gles des effectifs pairs et impairs", questions: [] },
          3: { name: "Utilit\xE9 et calculs", questions: [] },
          4: { name: "Pi\xE8ges fr\xE9quents", questions: [] },
          5: { name: "Confusions courantes", questions: [] },
          6: { name: "Proportions et partages", questions: [] },
          7: { name: "Dispersion et positions", questions: [] },
          8: { name: "Pr\xE9cisions sur la dispersion", questions: [] },
          9: { name: "R\xE9visions globales", questions: [] }
        }
      },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      {
        type: 0 /* challenge */,
        id: "challenge-statistiques-01",
        name: "D\xE9fi Statistiques et Pourcentages",
        topScore: "0",
        questionBlocks: {
          1: {
            name: "D\xE9finitions fondamentales",
            questions: [
              { value: "Moyenne : somme divis\xE9e par le nombre total.", true: true, explanation: "C'est la d\xE9finition exacte de la moyenne arithm\xE9tique : le total divis\xE9 par l'effectif." },
              { value: "M\xE9diane : valeur centrale des donn\xE9es ordonn\xE9es.", true: true, explanation: "La m\xE9diane est le point milieu qui s\xE9pare une s\xE9rie ordonn\xE9e en deux groupes \xE9gaux." },
              { value: "Pourcentage : proportion sur 10.", true: false, explanation: "Un pourcentage est une proportion calcul\xE9e sur une base de 100, pas de 10." },
              { value: "Mode : valeur la plus fr\xE9quente.", true: true, explanation: "Le mode correspond \xE0 la valeur qui poss\xE8de le plus grand effectif dans une s\xE9rie." },
              { value: "\xC9tendue : plus grande valeur moins la plus petite.", true: true, explanation: "L'\xE9tendue mesure l'\xE9cart total entre les deux extr\xEAmes d'une s\xE9rie de donn\xE9es." }
            ]
          },
          2: {
            name: "R\xE8gles des effectifs pairs et impairs",
            questions: [
              { value: "M\xE9diane (nombre impair) : valeur du milieu.", true: true, explanation: "Avec un effectif impair, la m\xE9diane correspond pr\xE9cis\xE9ment \xE0 la valeur situ\xE9e \xE0 la position centrale." },
              { value: "M\xE9diane (nombre pair) : moyenne des valeurs centrales.", true: true, explanation: "Avec un effectif pair, on calcule la moyenne entre les deux valeurs situ\xE9es au centre pour obtenir la m\xE9diane." },
              { value: "Moyenne : diff\xE9rence entre la plus grande et petite valeur.", true: false, explanation: "Cette d\xE9finition correspond \xE0 l'\xE9tendue, pas \xE0 la moyenne." },
              { value: "Pourcentage : proportion sur 100.", true: true, explanation: "Le mot 'pour cent' signifie litt\xE9ralement une fraction de cent." },
              { value: "\xC9tendue : donne une id\xE9e de la dispersion.", true: true, explanation: "Bien que simple, l'\xE9tendue est le premier indicateur pour voir comment les donn\xE9es sont \xE9tal\xE9es." }
            ]
          },
          3: {
            name: "Utilit\xE9 et calculs",
            questions: [
              { value: "Pourcentages : comparent des fractions de quantit\xE9.", true: true, explanation: "Ils permettent de mettre sur une m\xEAme base (100) des quantit\xE9s initialement diff\xE9rentes pour les comparer." },
              { value: "Pourcentage : se calcule en multipliant par 100.", true: true, explanation: "Le passage d'un ratio d\xE9cimal au pourcentage se fait par une multiplication par 100." },
              { value: "Mode : se calcule en divisant la somme totale.", true: false, explanation: "C'est le calcul de la moyenne. Le mode se trouve par observation des fr\xE9quences." },
              { value: "Moyenne arithm\xE9tique : somme de toutes les valeurs divis\xE9e.", true: true, explanation: "C'est la proc\xE9dure standard pour trouver la valeur moyenne d'un ensemble." },
              { value: "\xC9tendue : valeur centrale des donn\xE9es.", true: false, explanation: "La valeur centrale est la m\xE9diane. L'\xE9tendue est une mesure de l'\xE9cart entre les extr\xEAmes." }
            ]
          },
          4: {
            name: "Pi\xE8ges fr\xE9quents",
            questions: [
              { value: "M\xE9diane : valeur la plus fr\xE9quente.", true: false, explanation: "La valeur la plus fr\xE9quente est le mode. La m\xE9diane est la valeur de position centrale." },
              { value: "\xC9tendue : somme de toutes les valeurs.", true: false, explanation: "L'\xE9tendue est une diff\xE9rence (Max - Min), pas une somme." },
              { value: "Nombre pair : la m\xE9diane moyenne les deux centres.", true: true, explanation: "C'est la m\xE9thode conventionnelle lorsqu'il n'y a pas de valeur centrale unique." },
              { value: "Pourcentage : exprime une proportion sur 100.", true: true, explanation: "C'est la d\xE9finition fondamentale utilis\xE9e en math\xE9matiques et en statistiques." },
              { value: "Mode : valeur du milieu d'un nombre impair.", true: false, explanation: "C'est la m\xE9diane qui occupe cette position. Le mode peut \xEAtre n'importe quelle valeur r\xE9currente." }
            ]
          },
          5: {
            name: "Confusions courantes",
            questions: [
              { value: "Pourcentage : proportion sur 1000.", true: false, explanation: "Une proportion sur 1000 est un 'pour mille' (\u2030), pas un pourcentage." },
              { value: "Nombre impair : la moyenne est au milieu.", true: false, explanation: "La position centrale appartient \xE0 la m\xE9diane. La moyenne d\xE9pend de la valeur num\xE9rique de tous les \xE9l\xE9ments." },
              { value: "\xC9tendue : \xE9cart entre la plus grande et la plus petite valeur.", true: true, explanation: "C'est la mesure de la largeur totale de l'\xE9ventail des donn\xE9es." },
              { value: "Valeur centrale des donn\xE9es ordonn\xE9es : c'est la m\xE9diane.", true: true, explanation: "Une fois les donn\xE9es tri\xE9es, la valeur du milieu est bien la m\xE9diane." },
              { value: "Mode : somme divis\xE9e par le nombre total.", true: false, explanation: "Cette op\xE9ration d\xE9finit la moyenne arithm\xE9tique." }
            ]
          },
          6: {
            name: "Proportions et partages",
            questions: [
              { value: "M\xE9diane : compare des fractions de quantit\xE9.", true: false, explanation: "C'est le r\xF4le des pourcentages. La m\xE9diane indique une position de partage." },
              { value: "Nombre pair : l'\xE9tendue est la moyenne des centres.", true: false, explanation: "Ceci est la m\xE9thode pour trouver la m\xE9diane d'une s\xE9rie paire." },
              { value: "La valeur apparaissant le plus est le mode.", true: true, explanation: "C'est la d\xE9finition m\xEAme du caract\xE8re modal d'une s\xE9rie statistique." },
              { value: "Proportion sur 100 : c'est un pourcentage.", true: true, explanation: "C'est la d\xE9finition standard d'un taux de pourcentage." },
              { value: "Moyenne : somme totale divis\xE9e par le nombre.", true: true, explanation: "Formule classique de la moyenne de n'importe quel groupe de nombres." }
            ]
          },
          7: {
            name: "Dispersion et positions",
            questions: [
              { value: "\xC9tendue : se calcule en multipliant par 100.", true: false, explanation: "La multiplication par 100 sert au calcul du pourcentage, pas de l'\xE9tendue." },
              { value: "Dispersion des donn\xE9es : indiqu\xE9e par l'\xE9tendue.", true: true, explanation: "L'\xE9tendue est l'indicateur de dispersion le plus simple \xE0 calculer." },
              { value: "Nombre impair : l'\xE9tendue est au milieu.", true: false, explanation: "L'\xE9tendue n'est pas une position mais une distance. C'est la m\xE9diane qui est au milieu." },
              { value: "Valeur du milieu (impair) : c'est la m\xE9diane.", true: true, explanation: "D\xE9finition structurelle de la m\xE9diane pour une s\xE9rie \xE0 effectif impair." },
              { value: "Mode : exprime une proportion sur 100.", true: false, explanation: "Le mode est une valeur d'observation, pas un ratio de proportion." }
            ]
          },
          8: {
            name: "Pr\xE9cisions sur la dispersion",
            questions: [
              { value: "Moyenne : indique la dispersion des donn\xE9es.", true: false, explanation: "La moyenne est un indicateur de tendance centrale, pas de dispersion." },
              { value: "M\xE9diane : n\xE9cessite des donn\xE9es ordonn\xE9es.", true: true, explanation: "On ne peut pas identifier le milieu d'une s\xE9rie si les donn\xE9es ne sont pas tri\xE9es." },
              { value: "Mode : diff\xE9rence entre la plus grande et petite valeur.", true: false, explanation: "Ceci d\xE9finit l'\xE9tendue." },
              { value: "Pourcentage : proportion sur 50.", true: false, explanation: "Le pourcentage se r\xE9f\xE8re toujours \xE0 une base de 100." },
              { value: "Moyenne arithm\xE9tique : somme divis\xE9e par le nombre d'\xE9l\xE9ments.", true: true, explanation: "C'est la proc\xE9dure correcte pour obtenir la valeur moyenne d'un ensemble." }
            ]
          },
          9: {
            name: "R\xE9visions globales",
            questions: [
              { value: "Nombre pair : le mode est la moyenne des centres.", true: false, explanation: "C'est la m\xE9diane qui se calcule ainsi. Le mode reste la valeur la plus fr\xE9quente." },
              { value: "Comparer des fractions : utilit\xE9 des pourcentages.", true: true, explanation: "Leur base commune de 100 facilite grandement la comparaison entre diff\xE9rents groupes." },
              { value: "\xC9tendue : valeur la plus fr\xE9quente.", true: false, explanation: "La valeur la plus fr\xE9quente est le mode. L'\xE9tendue est la plage de valeurs (Max-Min)." },
              { value: "M\xE9diane : calculable sans ordonner les donn\xE9es.", true: false, explanation: "L'ordre est indispensable pour identifier physiquement ou math\xE9matiquement le centre." },
              { value: "Fraction multipli\xE9e par 100 : donne souvent un pourcentage.", true: true, explanation: "C'est la transformation classique d'un ratio en forme de pourcentage." }
            ]
          }
        },
        answeredQuestions: {
          1: { name: "D\xE9finitions fondamentales", questions: [] },
          2: { name: "R\xE8gles des effectifs pairs et impairs", questions: [] },
          3: { name: "Utilit\xE9 et calculs", questions: [] },
          4: { name: "Pi\xE8ges fr\xE9quents", questions: [] },
          5: { name: "Confusions courantes", questions: [] },
          6: { name: "Proportions et partages", questions: [] },
          7: { name: "Dispersion et positions", questions: [] },
          8: { name: "Pr\xE9cisions sur la dispersion", questions: [] },
          9: { name: "R\xE9visions globales", questions: [] }
        }
      },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      null,
      null,
      null,
      null,
      { type: 1 /* form */, id: 1 /* golem2 */.toString(), questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 100+100",
          answer: "200",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 23+23",
          answer: "46",
          validated: false
        }
      ] },
      null,
      null,
      null,
      { type: 1 /* form */, id: 1 /* golem2 */.toString(), questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      null,
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      null,
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 1 /* form */, id: 1 /* golem2 */.toString(), questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      null,
      null,
      null,
      { type: 1 /* form */, id: 1 /* golem2 */.toString(), questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      null,
      null,
      null,
      { type: 1 /* form */, id: 1 /* golem2 */.toString(), questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      null,
      null,
      null,
      null,
      { type: 1 /* form */, id: 1 /* golem2 */.toString(), questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      { type: 2 /* character */, id: "06", name: 3 /* elves */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      { type: 2 /* character */, id: "06", name: 4 /* elves_and_dragon */ },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      { type: 2 /* character */, id: "02", name: 0 /* golem_master */ },
      null,
      null,
      { type: 2 /* character */, id: "02", name: 0 /* golem_master */ },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      { type: 2 /* character */, id: "02", name: 0 /* golem_master */ },
      { type: 1 /* form */, id: 1 /* golem2 */.toString(), questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      null,
      null,
      { type: 1 /* form */, id: 1 /* golem2 */.toString(), questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      null,
      null,
      { type: 2 /* character */, id: "02", name: 1 /* mountain_god */ },
      { type: 2 /* character */, id: "02", name: 0 /* golem_master */ },
      { type: 1 /* form */, id: "1234ER", questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd15c" },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd17e" },
      { type: 1 /* form */, id: "04", questionIndex: 0, formBlocks: [
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 1+1",
          answer: "2",
          validated: false
        },
        {
          questionBlockType: 0 /* REGULAR_QUESTION */,
          question: "combien fait 2+2",
          answer: "4",
          validated: false
        }
      ] },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd1a2" },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd1c6" },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd1ea" },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd1fa" },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd20a" },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd21a" },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd22a" },
      { type: 0 /* challenge */, topScore: "D", id: "677e814577322467895fd23a" }
    ],
    elementsOnScreen: [],
    subBlockContainers: [
      {
        /*
        
               enum SubBlockContainerAnimations {
                 IDLE,
                 RUN,
                 WALK_AND_IDLE
               }
        
               enum MapMode {
                 visit,
                 fight
               }
                 
              
               images : [
                 {
                   src:
                   zIndex: 
                   animations: SubBlockContainerAnimation,
                   mode: MapMode
                 },
        
                 {
                 }
               ]
        
               const createAndLaunchMovePlusIdleAnimationSet = (character) => {
                  
                 //
        
                 //La procedure
        
                 currentAnimations
        
                 nextAnimation
        
                 trigger
               
                 //procesus, on check on check on check
        
                 launchAnimations(animationArray){
                    animationArray.forEach(launchAnimation(animationArray));
                 }
        
                 if(nextAnimationShouldBeLaunched){
                    interuptCurrentAnimationArray(// ca peut être un subSet en fait)
                 }
        
                 interruptCurrentAnimations = (animations) => {
                    animations.forEach(
                       interuptAnimation(animation);
                    )
                 }
        
                 cont nextAnimationShouldBeLaunched = ( //necessité de passer des paramètres, potentiellement) => {
                   return true/false; //tout simplement
                 }
        
               }
        
                const registerSubBlockCharacters = () => {
        
                  const newUuid = genereateNewUuid();
        
                  const subBlockCharacterAnimationSet = createMovePlusIdleAnimationSet(character);
        
                  currentBlock.subBlockCharactersAnimationSetsList.add(newUuid, subBlockCharacterAnimationSet);
        
        
                
                }
         
        
              */
      }
    ],
    elementsCreationBlocked: false,
    startIndex: 0,
    endIndex: 0,
    currentIndex: 0,
    heroMode: 0 /* normal */
  };
  var persistedMapSlice = createSlice({
    name: "map",
    initialState: initialState2,
    reducers: {
      setElements: (state, action) => {
        state.elements = action.payload.elements;
      },
      setEndIndex: (state, action) => {
        state.endIndex = action.payload;
      },
      increaseEndIndex: (state) => {
        state.endIndex++;
      },
      decreaseEndIndex: (state) => {
        state.endIndex--;
      },
      setStartIndex: (state, action) => {
        state.startIndex = action.payload;
      },
      increaseStartIndex: (state) => {
        state.startIndex++;
      },
      decreaseStartIndex: (state) => {
        state.startIndex--;
      },
      updateCurrentIndex: (state, action) => {
        state.currentIndex = action.payload;
      },
      addElementOnScreen: (state, action) => {
        const elementIndex = action.payload;
        if (elementIndex > state.elements.length - 1 || elementIndex < 0) {
          return;
        }
        const elementToAdd = state.elements[elementIndex];
        if (!elementToAdd) {
          return;
        }
        state.elementsOnScreen.push();
      },
      setElementsCreationBlocked: (state, action) => {
        state.elementsCreationBlocked = action.payload;
      },
      // This function removes an element from the elementsOnScreen array based on its index
      removeElementFromElementsOnScreen: (state, action) => {
        const removedElementIndex = action.payload;
        if (removedElementIndex > state.elementsOnScreen.length - 1 || removedElementIndex < 0) {
          return;
        }
        state.elementsOnScreen.splice(removedElementIndex, 1);
      },
      setHeroMode: (state, action) => {
        state.heroMode = action.payload;
      },
      increaseQuestionIndex: (state, action) => {
        const elementId = action.payload;
        const element = state.elements.find((el) => (el == null ? void 0 : el.id) === elementId);
        if (element && element.type === 1 /* form */ && typeof element.questionIndex === "number" && Array.isArray(element.formBlocks) && element.questionIndex < element.formBlocks.length - 1) {
          console.log(element.questionIndex);
          element.questionIndex++;
          console.log("after >");
          console.log(element.questionIndex);
        } else {
          alert("nope");
        }
      }
    }
  });
  var { setElements, increaseEndIndex, increaseQuestionIndex, decreaseEndIndex, increaseStartIndex, decreaseStartIndex, updateCurrentIndex, addElementOnScreen, removeElementFromElementsOnScreen, setEndIndex, setStartIndex, setHeroMode, setElementsCreationBlocked } = persistedMapSlice.actions;
  var persisted_mapSlice_default = persistedMapSlice.reducer;

  // src/redux/slices/userSlice.ts
  var initialState3 = {
    userId: null,
    name: null,
    token: null
  };
  var userSlice = createSlice({
    name: "user",
    initialState: initialState3,
    reducers: {
      setUser: (state, action) => {
        state.userId = action.payload.userId;
        state.name = action.payload.name;
        state.token = action.payload.token;
      },
      clearUser: (state) => {
        state.userId = null;
        state.name = null;
        state.token = null;
      }
    }
  });
  var { setUser, clearUser } = userSlice.actions;
  var userSlice_default = userSlice.reducer;

  // src/redux/slices/unpersisted_mapSlice.ts
  var initialState4 = {
    currentlyFinishingChallenge: false
  };
  var unpersistedMapSlice = createSlice({
    name: "map",
    initialState: initialState4,
    reducers: {
      setCurrentlyFinishingChallenge: (state, action) => {
        state.currentlyFinishingChallenge = action.payload;
      }
    }
  });
  var { setCurrentlyFinishingChallenge } = unpersistedMapSlice.actions;
  var unpersisted_mapSlice_default = unpersistedMapSlice.reducer;

  // node_modules/redux-persist/es/constants.js
  var KEY_PREFIX = "persist:";
  var FLUSH = "persist/FLUSH";
  var REHYDRATE = "persist/REHYDRATE";
  var PAUSE = "persist/PAUSE";
  var PERSIST = "persist/PERSIST";
  var PURGE = "persist/PURGE";
  var DEFAULT_VERSION = -1;

  // node_modules/redux-persist/es/stateReconciler/autoMergeLevel1.js
  function _typeof(obj) {
    if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
      _typeof = function _typeof2(obj2) {
        return typeof obj2;
      };
    } else {
      _typeof = function _typeof2(obj2) {
        return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
      };
    }
    return _typeof(obj);
  }
  function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
      var symbols = Object.getOwnPropertySymbols(object);
      if (enumerableOnly) symbols = symbols.filter(function(sym) {
        return Object.getOwnPropertyDescriptor(object, sym).enumerable;
      });
      keys.push.apply(keys, symbols);
    }
    return keys;
  }
  function _objectSpread(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? arguments[i] : {};
      if (i % 2) {
        ownKeys(source, true).forEach(function(key) {
          _defineProperty(target, key, source[key]);
        });
      } else if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
      } else {
        ownKeys(source).forEach(function(key) {
          Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
      }
    }
    return target;
  }
  function _defineProperty(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  function autoMergeLevel1(inboundState, originalState, reducedState, _ref) {
    var debug = _ref.debug;
    var newState = _objectSpread({}, reducedState);
    if (inboundState && _typeof(inboundState) === "object") {
      Object.keys(inboundState).forEach(function(key) {
        if (key === "_persist") return;
        if (originalState[key] !== reducedState[key]) {
          if (debug) console.log("redux-persist/stateReconciler: sub state for key `%s` modified, skipping.", key);
          return;
        }
        newState[key] = inboundState[key];
      });
    }
    if (debug && inboundState && _typeof(inboundState) === "object") console.log("redux-persist/stateReconciler: rehydrated keys '".concat(Object.keys(inboundState).join(", "), "'"));
    return newState;
  }

  // node_modules/redux-persist/es/createPersistoid.js
  function createPersistoid(config) {
    var blacklist = config.blacklist || null;
    var whitelist = config.whitelist || null;
    var transforms = config.transforms || [];
    var throttle = config.throttle || 0;
    var storageKey = "".concat(config.keyPrefix !== void 0 ? config.keyPrefix : KEY_PREFIX).concat(config.key);
    var storage2 = config.storage;
    var serialize;
    if (config.serialize === false) {
      serialize = function serialize2(x) {
        return x;
      };
    } else if (typeof config.serialize === "function") {
      serialize = config.serialize;
    } else {
      serialize = defaultSerialize;
    }
    var writeFailHandler = config.writeFailHandler || null;
    var lastState = {};
    var stagedState = {};
    var keysToProcess = [];
    var timeIterator = null;
    var writePromise = null;
    var update = function update2(state) {
      Object.keys(state).forEach(function(key) {
        if (!passWhitelistBlacklist(key)) return;
        if (lastState[key] === state[key]) return;
        if (keysToProcess.indexOf(key) !== -1) return;
        keysToProcess.push(key);
      });
      Object.keys(lastState).forEach(function(key) {
        if (state[key] === void 0 && passWhitelistBlacklist(key) && keysToProcess.indexOf(key) === -1 && lastState[key] !== void 0) {
          keysToProcess.push(key);
        }
      });
      if (timeIterator === null) {
        timeIterator = setInterval(processNextKey, throttle);
      }
      lastState = state;
    };
    function processNextKey() {
      if (keysToProcess.length === 0) {
        if (timeIterator) clearInterval(timeIterator);
        timeIterator = null;
        return;
      }
      var key = keysToProcess.shift();
      var endState = transforms.reduce(function(subState, transformer) {
        return transformer.in(subState, key, lastState);
      }, lastState[key]);
      if (endState !== void 0) {
        try {
          stagedState[key] = serialize(endState);
        } catch (err) {
          console.error("redux-persist/createPersistoid: error serializing state", err);
        }
      } else {
        delete stagedState[key];
      }
      if (keysToProcess.length === 0) {
        writeStagedState();
      }
    }
    function writeStagedState() {
      Object.keys(stagedState).forEach(function(key) {
        if (lastState[key] === void 0) {
          delete stagedState[key];
        }
      });
      writePromise = storage2.setItem(storageKey, serialize(stagedState)).catch(onWriteFail);
    }
    function passWhitelistBlacklist(key) {
      if (whitelist && whitelist.indexOf(key) === -1 && key !== "_persist") return false;
      if (blacklist && blacklist.indexOf(key) !== -1) return false;
      return true;
    }
    function onWriteFail(err) {
      if (writeFailHandler) writeFailHandler(err);
      if (err && true) {
        console.error("Error storing data", err);
      }
    }
    var flush = function flush2() {
      while (keysToProcess.length !== 0) {
        processNextKey();
      }
      return writePromise || Promise.resolve();
    };
    return {
      update,
      flush
    };
  }
  function defaultSerialize(data) {
    return JSON.stringify(data);
  }

  // node_modules/redux-persist/es/getStoredState.js
  function getStoredState(config) {
    var transforms = config.transforms || [];
    var storageKey = "".concat(config.keyPrefix !== void 0 ? config.keyPrefix : KEY_PREFIX).concat(config.key);
    var storage2 = config.storage;
    var debug = config.debug;
    var deserialize;
    if (config.deserialize === false) {
      deserialize = function deserialize2(x) {
        return x;
      };
    } else if (typeof config.deserialize === "function") {
      deserialize = config.deserialize;
    } else {
      deserialize = defaultDeserialize;
    }
    return storage2.getItem(storageKey).then(function(serialized) {
      if (!serialized) return void 0;
      else {
        try {
          var state = {};
          var rawState = deserialize(serialized);
          Object.keys(rawState).forEach(function(key) {
            state[key] = transforms.reduceRight(function(subState, transformer) {
              return transformer.out(subState, key, rawState);
            }, deserialize(rawState[key]));
          });
          return state;
        } catch (err) {
          if (debug) console.log("redux-persist/getStoredState: Error restoring data ".concat(serialized), err);
          throw err;
        }
      }
    });
  }
  function defaultDeserialize(serial) {
    return JSON.parse(serial);
  }

  // node_modules/redux-persist/es/purgeStoredState.js
  function purgeStoredState(config) {
    var storage2 = config.storage;
    var storageKey = "".concat(config.keyPrefix !== void 0 ? config.keyPrefix : KEY_PREFIX).concat(config.key);
    return storage2.removeItem(storageKey, warnIfRemoveError);
  }
  function warnIfRemoveError(err) {
    if (err && true) {
      console.error("redux-persist/purgeStoredState: Error purging data stored state", err);
    }
  }

  // node_modules/redux-persist/es/persistReducer.js
  function ownKeys2(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
      var symbols = Object.getOwnPropertySymbols(object);
      if (enumerableOnly) symbols = symbols.filter(function(sym) {
        return Object.getOwnPropertyDescriptor(object, sym).enumerable;
      });
      keys.push.apply(keys, symbols);
    }
    return keys;
  }
  function _objectSpread2(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? arguments[i] : {};
      if (i % 2) {
        ownKeys2(source, true).forEach(function(key) {
          _defineProperty2(target, key, source[key]);
        });
      } else if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
      } else {
        ownKeys2(source).forEach(function(key) {
          Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
      }
    }
    return target;
  }
  function _defineProperty2(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  function _objectWithoutProperties(source, excluded) {
    if (source == null) return {};
    var target = _objectWithoutPropertiesLoose(source, excluded);
    var key, i;
    if (Object.getOwnPropertySymbols) {
      var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
      for (i = 0; i < sourceSymbolKeys.length; i++) {
        key = sourceSymbolKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
        target[key] = source[key];
      }
    }
    return target;
  }
  function _objectWithoutPropertiesLoose(source, excluded) {
    if (source == null) return {};
    var target = {};
    var sourceKeys = Object.keys(source);
    var key, i;
    for (i = 0; i < sourceKeys.length; i++) {
      key = sourceKeys[i];
      if (excluded.indexOf(key) >= 0) continue;
      target[key] = source[key];
    }
    return target;
  }
  var DEFAULT_TIMEOUT = 5e3;
  function persistReducer(config, baseReducer) {
    if (true) {
      if (!config) throw new Error("config is required for persistReducer");
      if (!config.key) throw new Error("key is required in persistor config");
      if (!config.storage) throw new Error("redux-persist: config.storage is required. Try using one of the provided storage engines `import storage from 'redux-persist/lib/storage'`");
    }
    var version = config.version !== void 0 ? config.version : DEFAULT_VERSION;
    var debug = config.debug || false;
    var stateReconciler = config.stateReconciler === void 0 ? autoMergeLevel1 : config.stateReconciler;
    var getStoredState2 = config.getStoredState || getStoredState;
    var timeout = config.timeout !== void 0 ? config.timeout : DEFAULT_TIMEOUT;
    var _persistoid = null;
    var _purge = false;
    var _paused = true;
    var conditionalUpdate = function conditionalUpdate2(state) {
      state._persist.rehydrated && _persistoid && !_paused && _persistoid.update(state);
      return state;
    };
    return function(state, action) {
      var _ref = state || {}, _persist = _ref._persist, rest = _objectWithoutProperties(_ref, ["_persist"]);
      var restState = rest;
      if (action.type === PERSIST) {
        var _sealed = false;
        var _rehydrate = function _rehydrate2(payload, err) {
          if (_sealed) console.error('redux-persist: rehydrate for "'.concat(config.key, '" called after timeout.'), payload, err);
          if (!_sealed) {
            action.rehydrate(config.key, payload, err);
            _sealed = true;
          }
        };
        timeout && setTimeout(function() {
          !_sealed && _rehydrate(void 0, new Error('redux-persist: persist timed out for persist key "'.concat(config.key, '"')));
        }, timeout);
        _paused = false;
        if (!_persistoid) _persistoid = createPersistoid(config);
        if (_persist) {
          return _objectSpread2({}, baseReducer(restState, action), {
            _persist
          });
        }
        if (typeof action.rehydrate !== "function" || typeof action.register !== "function") throw new Error("redux-persist: either rehydrate or register is not a function on the PERSIST action. This can happen if the action is being replayed. This is an unexplored use case, please open an issue and we will figure out a resolution.");
        action.register(config.key);
        getStoredState2(config).then(function(restoredState) {
          var migrate = config.migrate || function(s, v) {
            return Promise.resolve(s);
          };
          migrate(restoredState, version).then(function(migratedState) {
            _rehydrate(migratedState);
          }, function(migrateErr) {
            if (migrateErr) console.error("redux-persist: migration error", migrateErr);
            _rehydrate(void 0, migrateErr);
          });
        }, function(err) {
          _rehydrate(void 0, err);
        });
        return _objectSpread2({}, baseReducer(restState, action), {
          _persist: {
            version,
            rehydrated: false
          }
        });
      } else if (action.type === PURGE) {
        _purge = true;
        action.result(purgeStoredState(config));
        return _objectSpread2({}, baseReducer(restState, action), {
          _persist
        });
      } else if (action.type === FLUSH) {
        action.result(_persistoid && _persistoid.flush());
        return _objectSpread2({}, baseReducer(restState, action), {
          _persist
        });
      } else if (action.type === PAUSE) {
        _paused = true;
      } else if (action.type === REHYDRATE) {
        if (_purge) return _objectSpread2({}, restState, {
          _persist: _objectSpread2({}, _persist, {
            rehydrated: true
          })
          // @NOTE if key does not match, will continue to default else below
        });
        if (action.key === config.key) {
          var reducedState = baseReducer(restState, action);
          var inboundState = action.payload;
          var reconciledRest = stateReconciler !== false && inboundState !== void 0 ? stateReconciler(inboundState, state, reducedState, config) : reducedState;
          var _newState = _objectSpread2({}, reconciledRest, {
            _persist: _objectSpread2({}, _persist, {
              rehydrated: true
            })
          });
          return conditionalUpdate(_newState);
        }
      }
      if (!_persist) return baseReducer(state, action);
      var newState = baseReducer(restState, action);
      if (newState === restState) return state;
      return conditionalUpdate(_objectSpread2({}, newState, {
        _persist
      }));
    };
  }

  // src/redux/index.ts
  var import_storage = __toESM(require_storage(), 1);
  var persistConfig = {
    key: "root",
    storage: import_storage.default
  };
  var persistedUserReducer = persistReducer(persistConfig, userSlice_default);
  var persistedChallengeReducer = persistReducer(persistConfig, challengeSlice_default);
  var persistedMapReducer = persistReducer(persistConfig, persisted_mapSlice_default);
  var store = configureStore({
    reducer: {
      user: persistedUserReducer,
      challenge: persistedChallengeReducer,
      persistedMap: persistedMapReducer,
      unpersistedMapReducer: unpersisted_mapSlice_default
    }
  });

  // src/challenge.ts
  var gameMode = 0 /* discovery */;
  var WORLDS = {
    elfesMountain: {
      name: "elfes_mountain",
      mapLayers: [0, 0.6, 1.3]
    },
    forest: {
      name: "forest",
      mapLayers: [1, 1.3, 1.5]
    },
    cave: {
      name: "cave",
      mapLayers: [1.2, 1.45]
    },
    cave_2: {
      name: "cave_2",
      mapLayers: [1.1, 1.4]
    },
    orcs_realm: {
      name: "orcs_realm",
      mapLayers: [1.5, 1.8]
    }
  };
  var bonusSpeed = 1;
  var bonusSpeedIncreaseIndex = 1;
  var attackIndex = 0;
  var currentChallengeLevel = 1;
  var currentAnswerIndex = 0;
  var currentWorld = WORLDS.forest;
  var lastMapSetIndex = 1;
  var nextEnemyDistanceFromTheRightOfTheScreenInPixels = 5e3;
  var currentCinematicMode = 0 /* NONE */;
  var currentFormIndex = 0;
  var gateOpened = false;
  var enemyCurrentlyOnScreen = 0 /* RED_DWARF */;
  var mountainGodHurt = true;
  var currentMapBlockHeightAndWidthComparedToScreen = 1;
  var nextEnemyDistanceFromTheRightOfTheScreenInVw = 1e3;
  var totalNumberOfFormQuestions = 42;
  var updateRemainingFormQuestionsInfos = () => {
    const remainingFormQuestionInfoContainer = document.getElementById("extended_form_container_ba");
    remainingFormQuestionInfoContainer.innerHTML = `${currentFormIndex}/${totalNumberOfFormQuestions}`;
  };
  var getEnemyDistanceFromRightInPixels = (distanceInVw) => {
    return distanceInVw / 100 * window.innerWidth;
  };
  var createChallengeProgressBar = () => {
    const canvas = document.getElementById("rc");
    const ctx = canvas.getContext("2d");
    const N = 5, GAP_DEG = 5, SEG_DEG = (360 - N * GAP_DEG) / N;
    const LABELS = ["Palier 1", "Palier 2", "Palier 3", "Palier 4", "Palier 5"];
    const AZURE = "#378ADD", BG = "#042C53", GOLD = "#BA7517";
    let size = 0;
    let CX = 0;
    let CY = 0;
    let R = 0;
    let W = 0;
    let currentPct = 75;
    let animRaf = null;
    let pulseDir = -1;
    let pulseInterval = null;
    const degToRad = (d) => d * Math.PI / 180;
    const resize = () => {
      const c = document.getElementById("challenge_progress_bar_container");
      size = Math.min(c.clientWidth, c.clientHeight);
      canvas.width = canvas.height = size;
      CX = CY = size / 2;
      R = size * 0.4;
      W = size * 0.075;
      draw(currentPct);
    };
    const draw = (pct) => {
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(CX, CY);
      ctx.rotate(degToRad(-90));
      for (let i = 0; i < N; i++) {
        const s = degToRad(i * (SEG_DEG + GAP_DEG));
        const e = degToRad(i * (SEG_DEG + GAP_DEG) + SEG_DEG);
        const segMin = i * 20, segMax = (i + 1) * 20;
        const fill = pct >= segMax ? 1 : pct > segMin ? (pct - segMin) / 20 : 0;
        ctx.beginPath();
        ctx.arc(0, 0, R, s, e);
        ctx.strokeStyle = BG;
        ctx.lineWidth = W;
        ctx.stroke();
        if (fill > 0) {
          ctx.beginPath();
          ctx.arc(0, 0, R, s, s + (e - s) * fill);
          ctx.strokeStyle = AZURE;
          ctx.lineWidth = W;
          ctx.stroke();
        }
      }
      for (let i = 0; i <= N; i++) {
        const dr = degToRad(i * (SEG_DEG + GAP_DEG) - GAP_DEG / 2);
        ctx.beginPath();
        ctx.moveTo(Math.cos(dr) * (R - W / 2 - 1), Math.sin(dr) * (R - W / 2 - 1));
        ctx.lineTo(Math.cos(dr) * (R + W / 2 + 1), Math.sin(dr) * (R + W / 2 + 1));
        ctx.strokeStyle = GOLD;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();
      const idx = Math.min(4, Math.floor(pct / 20));
      const pv = document.getElementById("pv");
      const ps = document.getElementById("ps");
      pv.innerHTML = Math.round(pct) + '<span style="font-size:' + size * 0.08 + 'px">%</span>';
      pv.style.fontSize = size * 0.15 + "px";
      ps.textContent = LABELS[idx];
      ps.style.fontSize = size * 0.09 + "px";
    };
    const setProgress2 = (v) => {
      currentPct = Math.max(0, Math.min(100, v));
      draw(currentPct);
    };
    const animateProgress2 = (target) => {
      if (animRaf) cancelAnimationFrame(animRaf);
      const step = () => {
        const d = target - currentPct;
        if (Math.abs(d) < 0.3) {
          currentPct = target;
          draw(currentPct);
          return;
        }
        currentPct += d * 0.08;
        draw(currentPct);
        animRaf = requestAnimationFrame(step);
      };
      animRaf = requestAnimationFrame(step);
    };
    const togglePulse2 = () => {
      if (pulseInterval) {
        clearInterval(pulseInterval);
        pulseInterval = null;
        return;
      }
      pulseInterval = setInterval(() => {
        currentPct += pulseDir * 0.8;
        if (currentPct >= 98) pulseDir = -1;
        if (currentPct <= 2) pulseDir = 1;
        draw(currentPct);
      }, 20);
    };
    window.addEventListener("resize", resize);
    resize();
    return { setProgress: setProgress2, animateProgress: animateProgress2, togglePulse: togglePulse2 };
  };
  var { setProgress, animateProgress, togglePulse } = createChallengeProgressBar();
  var initChallengeProgressBar = () => {
    setProgress(0);
  };
  var updateDistanceWithNextEnemyIndicator = (nextEnemyDistanceFromTheRightOfTheScreen) => {
    const nextEnemyDistanceIndicator = document.getElementById("next_enemy_apparition_real_indicator_middle_div");
    const startingEnemyDistance = getEnemyDistanceFromRightInPixels(nextEnemyDistanceFromTheRightOfTheScreenInVw);
    nextEnemyDistanceIndicator.style.width = nextEnemyDistanceFromTheRightOfTheScreen / startingEnemyDistance * 100 + "%";
  };
  var flameThrowerAudio = document.getElementById("flame_thrower");
  var windAudio = document.getElementById("wind_audio");
  var MAP_SETS = [];
  var heroContainer = document.getElementById("hero_container");
  var heroImage = document.getElementById("heroImg");
  var deadInterfaceContainer = document.getElementById("interface_container");
  var swordSlashImg = document.getElementById(
    "sword_slash"
  );
  var scoreContainer = document.getElementById("score");
  var scoreValue = document.getElementById("score_value");
  var topScoreContainer = document.getElementById("top_score_value");
  var topScoreValue = document.getElementById("top_score_value_b");
  var answerDataContainer = document.getElementById("answer_data_container");
  var answerDataValue = document.getElementById("answer_data_value");
  var scoreMalusContainer = document.getElementById("score_malus_container");
  var scoreMalusDetail = document.getElementById("score_malus_detail");
  var scoreRewardContainer = document.getElementById("score_reward_container");
  var scoreRewardDetail = document.getElementById("score_reward_detail");
  var specialMoveIndicator = document.getElementById("special_move_indicator");
  var specialMoveTimer = document.getElementById("special_move_timer");
  var extendedFormContainer = document.getElementById("extended_form_container");
  var currentChapterContainer = document.getElementById("current_chapter");
  var lightningImg = document.getElementById("lightning_img");
  var ANIMATION_HERO_RUN_DURATION_BETWEEN_FRAMES_IN_MS = 40;
  var ANIMATION_HERO_RUN_SUPER_SPEED_DURATION_BETWEEN_FRAMES_IN_MS = 66;
  var CAMERA_SUPER_SPEED_MULTIPLICATOR = 4;
  var heroContactPointContainerRatio = 0.3;
  var heroInTheRedZone = false;
  var idleTimerValue = 3;
  var lastStopInMs = null;
  var heroRunning = false;
  var idleTimeoutContainer = document.getElementById("idle_timeout_container");
  var SPECIAL_MODE_MAX_VALUE = 10;
  var handleHeroAndEnemyContact = (enemy) => {
    enemy.collideable = false;
    if (enemy.hurt) {
      return;
    }
    if (!superSpeedOn || enemy.answer.true) {
      killHero();
    } else if (superSpeedOn && !enemy.answer.true) {
      rewardHero();
      transformIfRequired();
    }
    triggerOpponentsApparition();
  };
  var ASSETS_PATH_BASE = "assets/challenge";
  var answers = null;
  var getUrlParameter = (name) => {
    const urlParams2 = new URLSearchParams(window.location.search);
    return urlParams2.get(name);
  };
  var getHeroLeft = () => {
    if (!heroContainer) {
      console.log("we cant get the hero left, the hero container was not initialized yet");
    }
    return heroContainer.getBoundingClientRect().left * (1 + heroContactPointContainerRatio);
  };
  var enemyViewPoint = document.getElementsByClassName(
    "enemyViewPoint"
  )[0];
  var enemyViewPointLogo = document.getElementById(
    "enemyViewPointLogo"
  );
  var enemyViewPointTile1 = document.getElementById(
    "enemyViewPointTile1"
  );
  var enemyViewPointTile2 = document.getElementById(
    "enemyViewPointTile2"
  );
  var enemyViewPointTile3 = document.getElementById(
    "enemyViewPointTile3"
  );
  var enemyViewPointTile4 = document.getElementById(
    "enemyViewPointTile4"
  );
  var viewPointTiles = [
    enemyViewPointTile1,
    enemyViewPointTile2,
    enemyViewPointTile3,
    enemyViewPointTile4
  ];
  var updateEnemyViewPointDisplay = () => {
    viewPointTiles.forEach(
      (tile) => tile.style.background = heroInTheRedZone ? "rgba(204, 40, 40, 0.514)" : "rgba(40, 108, 204, 0.514)"
    );
  };
  var runAudio = document.getElementById("run_audio");
  var dragonAudio = document.getElementById("dragon_audio");
  var getEnemyRealRight = (enemyContainer) => {
    return enemyContainer.getBoundingClientRect().left + (enemyContainer.getBoundingClientRect().width - enemyContainer.getBoundingClientRect().width * 0.3);
  };
  var getEnemyRight = (enemyContainer) => {
    return enemyContainer.getBoundingClientRect().right - enemyContainer.getBoundingClientRect().width * (enemyCurrentlyOnScreen === 0 /* RED_DWARF */ ? 63 / 170 : 16 / 64);
  };
  var stepsInSwow = document.getElementById(
    "snow_steps_audio"
  );
  var swordAudio = document.getElementById("sword_audio");
  var laserdAudio = document.getElementById("laser_audio");
  var epicAudio = document.getElementById(
    getUrlParameter("mode") === "hard" ? "hard_epic_audio" : "epic_audio"
  );
  var bassAudio = document.getElementById("bass_audio");
  var fireBackgroundAudio = document.getElementById(
    "fire_background_audio"
  );
  var electricityAudio = document.getElementById(
    "electricity_audio"
  );
  var transformationScreamAudio = document.getElementById(
    "transformation_scream_audio"
  );
  var hurtAudio = document.getElementById(
    "hero_hurt_audio"
  );
  var transformedEpicAudio = document.getElementById(
    "transformed_epic_audio"
  );
  var transformationOffAudio = document.getElementById(
    "transformation_off_audio"
  );
  var progressBar = document.getElementsByClassName(
    "progress"
  )[0];
  var bombAudio = document.getElementById("bomb_audio");
  var CURRENT_MAP_BLOCK_WIDTH = window.innerWidth;
  var setInitialGameVolume = () => {
    levelUpAudio.volume = 1;
    swordAudio.volume = 0.65;
    bombAudio.volume = 0.12;
    electricityAudio.volume = 0.7;
    transformationScreamAudio.volume = 0.25;
    hurtAudio.volume = 0.1;
    runAudio.volume = 0;
    stepsInSwow.volume = 0.7;
    stepsInSwow.playbackRate = 1.2;
  };
  var swordReach = window.innerWidth * 0.6;
  var gameLaunched = false;
  var TRANSFORMED_BONUS_RATIO = 1;
  var REWARD_UNIT = 1;
  var transformedAlready = false;
  var REWARD_TIMEOUT_DURATION = 5;
  var rewardStreak = 1;
  var hardMode = false;
  var TRANSFORMATION_THRESHOLD = 20;
  var preTransformed = false;
  var gameFinished = false;
  var runStopped = false;
  var score = 0;
  var heroHurt = false;
  var heroIsAlive = true;
  var lifePoints = { max: 10, value: 10 };
  var INVISIBILITY_DURATION_IN_MILLISECONDS = 300;
  var invisible = false;
  var ennemiesOnScreen = [];
  var enemiesComingTimeout = null;
  var transformed = false;
  var currentMalusContainerTimeout = null;
  var currentRewardContainerTimeout = null;
  var currentTransformationRewardContainerTimeout = null;
  var Answer = class {
    constructor(data, good) {
      this.data = data;
      this.good = good;
    }
  };
  var Enemy = class {
    constructor(character, answer) {
      this.collideable = true;
      this.hurt = false;
      this.character = character;
      this.answer = answer;
    }
  };
  var GAME_TIMEOUTS = {
    [0 /* HERO */]: [],
    [1 /* ENEMY */]: []
  };
  var MATHS_ARITHMETIC = {
    title: "Intermediate Arithmetic Challenge",
    good: [
      new Answer("12 + 8 = 20", true),
      new Answer("15 - 6 = 9", true),
      new Answer("9 + 7 = 16", true),
      new Answer("18 - 11 = 7", true),
      new Answer("14 + 6 = 20", true),
      new Answer("21 - 13 = 8", true),
      new Answer("16 + 5 = 21", true),
      new Answer("24 - 10 = 14", true),
      new Answer("13 + 8 = 21", true),
      new Answer("20 - 12 = 8", true)
    ],
    bad: [
      new Answer("12 + 8 = 22", false),
      new Answer("15 - 6 = 8", false),
      new Answer("9 + 7 = 15", false),
      new Answer("18 - 11 = 6", false),
      new Answer("14 + 6 = 22", false),
      new Answer("21 - 13 = 10", false),
      new Answer("16 + 5 = 22", false),
      new Answer("24 - 10 = 15", false),
      new Answer("13 + 8 = 20", false),
      new Answer("20 - 12 = 10", false)
    ]
  };
  var extendForm = (id) => {
    extendedFormContainer.style.display = "flex";
  };
  var closeForm = (event) => {
    extendedFormContainer.style.display = "none";
  };
  window.closeForm = closeForm;
  var shuffleChallengeQuestions = () => {
    const challenge = store.getState().persistedMap.elements[challengeIndex ? challengeIndex : 0];
    const copy = JSON.parse(JSON.stringify(challenge));
    for (const blockKey in copy.questionBlocks) {
      const questions = copy.questionBlocks[blockKey].questions;
      for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
      }
    }
    return copy;
  };
  var currentChallengeElement = shuffleChallengeQuestions();
  currentChapterContainer.innerHTML = currentChallengeElement.questionBlocks[currentChallengeLevel].name;
  var findNextAnswer = () => {
    if (currentChallengeLevel > 9) {
      return "done";
    }
    answers = currentChallengeElement.questionBlocks;
    currentChapterContainer.innerHTML = answers[currentChallengeLevel].name;
    if (currentAnswerIndex >= answers[currentChallengeLevel].questions.length) {
      currentChallengeLevel++;
      currentAnswerIndex = 0;
      currentChapterContainer.innerHTML = answers[currentChallengeLevel].name;
      if (currentChallengeLevel > 9) {
        return "done";
      }
    }
    const data = answers[currentChallengeLevel].questions[currentAnswerIndex];
    currentAnswerIndex++;
    return data;
  };
  var getChallengeGrade = () => {
    return score * 100;
  };
  var lastEnemyIndex = 0;
  var buildEnemy = (answer) => {
    enemyLaunchedAttack = false;
    const enemyCreationCallbacks = [
      createGreenOrcCharacter
    ];
    const enemyCharacter = enemyCreationCallbacks[lastEnemyIndex]();
    lastEnemyIndex++;
    if (lastEnemyIndex === enemyCreationCallbacks.length) {
      lastEnemyIndex = 0;
    }
    if (!enemyCharacter) {
      return;
    }
    document.getElementsByTagName("body")[0].append();
    const enemy = new Enemy(enemyCharacter, answer);
    ennemiesOnScreen.push(enemy);
    return enemy;
  };
  var initEnemyAnimations = (enemy) => {
    const enemyAnimations = enemy.character.animations;
    enemyAnimations.forEach(
      (animation) => {
        animation.animationsStatesBlocks.forEach(
          (animationBlock) => {
            ANIMATION_RUNNING_VALUES[animationBlock.animation.id] = 0;
          }
        );
      }
    );
    const appElementId = getAppIdByAnimationId(enemy.character.animations[0].animationsStatesBlocks[0].animation.id);
    if (!appElementId) {
      return;
    }
    APP_ELEMENTS_ANIMATION_QUEUE[appElementId].current_animation = null;
  };
  var buildAndLaunchEnemy = (answer) => {
    const enemy = buildEnemy(answer);
    initEnemyAnimations(enemy);
    if (!enemy) {
      return;
    }
    lightUpAnswerDataContainer();
    answerDataValue.innerHTML = enemy.answer.value;
    enemyOnScreen = true;
    teleportingEnemyApparitionIndex = 0;
    const getInitialEnemyDistanceFromTheRightOfTheScreen = () => {
      return nextEnemyDistanceFromTheRightOfTheScreenInVw / 100 * window.innerWidth;
    };
    getInitialEnemyDistanceFromTheRightOfTheScreen();
    const enemyMovementAnimation = getCharacterAnimationAccordingToType(enemy.character, 19 /* movement */);
    ANIMATION_RUNNING_VALUES[enemyMovementAnimation.id]++;
    launchAndMoveEnemy(enemy, 0, Date.now(), getInitialEnemyDistanceFromTheRightOfTheScreen());
  };
  var triggerOpponentsApparition = () => {
    const newAnswer = findNextAnswer();
    enemiesComingTimeout = setTimeout(
      () => {
        if (newAnswer && newAnswer !== "done") {
          buildAndLaunchEnemy(newAnswer);
        } else {
          launchEndOfChallenge();
        }
      },
      Math.random() > 0.5 ? 10 : 50
    );
  };
  var endOfChallengeContainer = document.getElementById("end_of_challenge_container");
  var transitionAudio = document.getElementById("transition_audio");
  var levelUpAudio = document.getElementById(
    "levelup_audio"
  );
  var breathAudio = document.getElementById("breath_audio");
  var tryAgain = () => {
    window.location.replace(window.location.href);
  };
  var launchEndOfChallenge = () => {
    endOfChallengeContainer.style.opacity = "1";
    endOfChallengeContainer.innerHTML = "Arriv\xE9e \xE0 la porte gel\xE9e...";
    hideChallengeDisplay();
    setTimeout(
      () => {
        endOfChallengeContainer.style.opacity = "0";
        store.dispatch(setCurrentlyFinishingChallenge(true));
        deadInterfaceContainer.style.display = "flex";
        alert("C'\xE9tait " + (answers[currentChallengeLevel].questions[currentAnswerIndex] ? "vrai" : "faux") + ", voici l'explication : " + answers[currentChallengeLevel].questions[currentAnswerIndex].value);
        if (heroIsAlive) {
          setTimeout(
            stopRun,
            1500
          );
        }
      },
      1500
    );
    runAudio.pause();
    stepsInSwow.pause();
    setTimeout(
      () => {
        transitionAudio.play();
        endOfChallengeContainer.style.opacity = "1";
        endOfChallengeContainer.innerHTML = "Note : D, acc\xE8se refus\xE9...";
      },
      4e3
    );
    return;
    gameFinished = true;
    document.getElementById("endOfGameInterface").style.display = "flex";
    clearGameTimeouts();
    initAllAnimations();
    heroImage.src = ASSETS_PATH_BASE + "/characters/hero/run/1.png";
    document.getElementById("transformation_background").style.display = "none";
    const grade = getChallengeGrade();
    const endOfChallengeButton = document.getElementById(
      "challengesuccessButton"
    );
    const displayEndOfGameButton = () => {
      if (grade === "A" || grade === "S") {
        endOfChallengeButton.style.display = "flex";
        levelUpAudio.play();
      }
    };
    setTimeout(() => {
      if (!grade) {
        return;
      }
      killAllAudios();
      document.getElementById("endOfGameInterfaceScore").innerHTML = grade;
      document.getElementById("endOfGameInterfaceScore").style.display = "flex";
      const stampAudio = document.getElementById(
        "stamp_audio"
      );
      stampAudio.play();
      setTimeout(() => {
        displayEndOfGameButton();
      }, 2e3);
    }, 1e3);
  };
  var ANIMATION_ID = /* @__PURE__ */ ((ANIMATION_ID2) => {
    ANIMATION_ID2[ANIMATION_ID2["hero_attack"] = 0] = "hero_attack";
    ANIMATION_ID2[ANIMATION_ID2["hero_attack_2"] = 1] = "hero_attack_2";
    ANIMATION_ID2[ANIMATION_ID2["hero_attack_3"] = 2] = "hero_attack_3";
    ANIMATION_ID2[ANIMATION_ID2["hero_run"] = 3] = "hero_run";
    ANIMATION_ID2[ANIMATION_ID2["hero_run_right"] = 4] = "hero_run_right";
    ANIMATION_ID2[ANIMATION_ID2["hero_run_left"] = 5] = "hero_run_left";
    ANIMATION_ID2[ANIMATION_ID2["hero_walk_right"] = 6] = "hero_walk_right";
    ANIMATION_ID2[ANIMATION_ID2["hero_walk_left"] = 7] = "hero_walk_left";
    ANIMATION_ID2[ANIMATION_ID2["hero_hurt"] = 8] = "hero_hurt";
    ANIMATION_ID2[ANIMATION_ID2["hero_death"] = 9] = "hero_death";
    ANIMATION_ID2[ANIMATION_ID2["hero_idle"] = 10] = "hero_idle";
    ANIMATION_ID2[ANIMATION_ID2["hero_second_idle"] = 11] = "hero_second_idle";
    ANIMATION_ID2[ANIMATION_ID2["hero_special_attack"] = 12] = "hero_special_attack";
    ANIMATION_ID2[ANIMATION_ID2["hero_teleportation"] = 13] = "hero_teleportation";
    ANIMATION_ID2[ANIMATION_ID2["learning_god_walk_left"] = 14] = "learning_god_walk_left";
    ANIMATION_ID2[ANIMATION_ID2["learning_god_idle"] = 15] = "learning_god_idle";
    ANIMATION_ID2[ANIMATION_ID2["learning_god_open_course"] = 16] = "learning_god_open_course";
    ANIMATION_ID2[ANIMATION_ID2["mountain_god_attack"] = 17] = "mountain_god_attack";
    ANIMATION_ID2[ANIMATION_ID2["mountain_god_hurt"] = 18] = "mountain_god_hurt";
    ANIMATION_ID2[ANIMATION_ID2["mountain_god_hurt_from_special_attack"] = 19] = "mountain_god_hurt_from_special_attack";
    ANIMATION_ID2[ANIMATION_ID2["mountain_god_teleportation"] = 20] = "mountain_god_teleportation";
    ANIMATION_ID2[ANIMATION_ID2["mountain_god_run"] = 21] = "mountain_god_run";
    ANIMATION_ID2[ANIMATION_ID2["mountain_god_idle"] = 22] = "mountain_god_idle";
    ANIMATION_ID2[ANIMATION_ID2["mountain_god_move"] = 23] = "mountain_god_move";
    ANIMATION_ID2[ANIMATION_ID2["male_orc_idle"] = 24] = "male_orc_idle";
    ANIMATION_ID2[ANIMATION_ID2["female_orc_idle"] = 25] = "female_orc_idle";
    ANIMATION_ID2[ANIMATION_ID2["stop"] = 26] = "stop";
    ANIMATION_ID2[ANIMATION_ID2["stop_time"] = 27] = "stop_time";
    ANIMATION_ID2[ANIMATION_ID2["cancel_stop_time"] = 28] = "cancel_stop_time";
    ANIMATION_ID2[ANIMATION_ID2["ghost_opponent_idle"] = 29] = "ghost_opponent_idle";
    ANIMATION_ID2[ANIMATION_ID2["ghost_opponent_run"] = 30] = "ghost_opponent_run";
    ANIMATION_ID2[ANIMATION_ID2["ghost_opponent_attack"] = 31] = "ghost_opponent_attack";
    ANIMATION_ID2[ANIMATION_ID2["ghost_opponent_death"] = 32] = "ghost_opponent_death";
    ANIMATION_ID2[ANIMATION_ID2["ghost_opponent_move"] = 33] = "ghost_opponent_move";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_idle"] = 34] = "hammer_opponent_idle";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_run"] = 35] = "hammer_opponent_run";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_attack"] = 36] = "hammer_opponent_attack";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_special_attack"] = 37] = "hammer_opponent_special_attack";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_special_attack2"] = 38] = "hammer_opponent_special_attack2";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_death"] = 39] = "hammer_opponent_death";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_death_from_special_attack"] = 40] = "hammer_opponent_death_from_special_attack";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_move"] = 41] = "hammer_opponent_move";
    ANIMATION_ID2[ANIMATION_ID2["hammer_opponent_taunt"] = 42] = "hammer_opponent_taunt";
    ANIMATION_ID2[ANIMATION_ID2["golem_opponent_idle"] = 43] = "golem_opponent_idle";
    ANIMATION_ID2[ANIMATION_ID2["golem_opponent_run"] = 44] = "golem_opponent_run";
    ANIMATION_ID2[ANIMATION_ID2["golem_opponent_attack"] = 45] = "golem_opponent_attack";
    ANIMATION_ID2[ANIMATION_ID2["golem_opponent_death"] = 46] = "golem_opponent_death";
    ANIMATION_ID2[ANIMATION_ID2["golem_opponent_death_from_special_attack"] = 47] = "golem_opponent_death_from_special_attack";
    ANIMATION_ID2[ANIMATION_ID2["golem_opponent_move"] = 48] = "golem_opponent_move";
    ANIMATION_ID2[ANIMATION_ID2["golem_master_transformation"] = 49] = "golem_master_transformation";
    ANIMATION_ID2[ANIMATION_ID2["golem_master_idle"] = 50] = "golem_master_idle";
    ANIMATION_ID2[ANIMATION_ID2["pnj1_transformation"] = 51] = "pnj1_transformation";
    ANIMATION_ID2[ANIMATION_ID2["pnj1_transformation2"] = 52] = "pnj1_transformation2";
    ANIMATION_ID2[ANIMATION_ID2["pnj2_idle"] = 53] = "pnj2_idle";
    ANIMATION_ID2[ANIMATION_ID2["king_opponent_idle"] = 54] = "king_opponent_idle";
    ANIMATION_ID2[ANIMATION_ID2["king_opponent_run"] = 55] = "king_opponent_run";
    ANIMATION_ID2[ANIMATION_ID2["king_opponent_attack"] = 56] = "king_opponent_attack";
    ANIMATION_ID2[ANIMATION_ID2["king_opponent_death"] = 57] = "king_opponent_death";
    ANIMATION_ID2[ANIMATION_ID2["king_opponent_move"] = 58] = "king_opponent_move";
    ANIMATION_ID2[ANIMATION_ID2["witch_opponent_idle"] = 59] = "witch_opponent_idle";
    ANIMATION_ID2[ANIMATION_ID2["witch_opponent_run"] = 60] = "witch_opponent_run";
    ANIMATION_ID2[ANIMATION_ID2["witch_opponent_attack"] = 61] = "witch_opponent_attack";
    ANIMATION_ID2[ANIMATION_ID2["witch_opponent_death"] = 62] = "witch_opponent_death";
    ANIMATION_ID2[ANIMATION_ID2["witch_opponent_death_from_special_attack"] = 63] = "witch_opponent_death_from_special_attack";
    ANIMATION_ID2[ANIMATION_ID2["witch_opponent_move"] = 64] = "witch_opponent_move";
    ANIMATION_ID2[ANIMATION_ID2["orc_opponent_idle"] = 65] = "orc_opponent_idle";
    ANIMATION_ID2[ANIMATION_ID2["orc_opponent_run"] = 66] = "orc_opponent_run";
    ANIMATION_ID2[ANIMATION_ID2["orc_opponent_attack"] = 67] = "orc_opponent_attack";
    ANIMATION_ID2[ANIMATION_ID2["orc_opponent_death"] = 68] = "orc_opponent_death";
    ANIMATION_ID2[ANIMATION_ID2["orc_opponent_move"] = 69] = "orc_opponent_move";
    ANIMATION_ID2[ANIMATION_ID2["dwarf_opponent_idle"] = 70] = "dwarf_opponent_idle";
    ANIMATION_ID2[ANIMATION_ID2["dwarf_opponent_run"] = 71] = "dwarf_opponent_run";
    ANIMATION_ID2[ANIMATION_ID2["dwarf_opponent_attack"] = 72] = "dwarf_opponent_attack";
    ANIMATION_ID2[ANIMATION_ID2["dwarf_opponent_death"] = 73] = "dwarf_opponent_death";
    ANIMATION_ID2[ANIMATION_ID2["dwarf_opponent_move"] = 74] = "dwarf_opponent_move";
    ANIMATION_ID2[ANIMATION_ID2["pike_man_idle"] = 75] = "pike_man_idle";
    ANIMATION_ID2[ANIMATION_ID2["pike_man_open_gate"] = 76] = "pike_man_open_gate";
    ANIMATION_ID2[ANIMATION_ID2["dragon_fly_right"] = 77] = "dragon_fly_right";
    ANIMATION_ID2[ANIMATION_ID2["dragon_fly_left"] = 78] = "dragon_fly_left";
    ANIMATION_ID2[ANIMATION_ID2["camera_left_to_right"] = 79] = "camera_left_to_right";
    ANIMATION_ID2[ANIMATION_ID2["camera_right_to_left"] = 80] = "camera_right_to_left";
    ANIMATION_ID2[ANIMATION_ID2["character_left_to_right_move"] = 81] = "character_left_to_right_move";
    ANIMATION_ID2[ANIMATION_ID2["hero_sword_slash"] = 82] = "hero_sword_slash";
    ANIMATION_ID2[ANIMATION_ID2["hero_transformation_pre_run"] = 83] = "hero_transformation_pre_run";
    ANIMATION_ID2[ANIMATION_ID2["hero_transformation_run"] = 84] = "hero_transformation_run";
    ANIMATION_ID2[ANIMATION_ID2["hero_transformation_hurt"] = 85] = "hero_transformation_hurt";
    ANIMATION_ID2[ANIMATION_ID2["hero_transformation_attack"] = 86] = "hero_transformation_attack";
    ANIMATION_ID2[ANIMATION_ID2["boss_idle"] = 87] = "boss_idle";
    ANIMATION_ID2[ANIMATION_ID2["boss_attack"] = 88] = "boss_attack";
    ANIMATION_ID2[ANIMATION_ID2["lightning"] = 89] = "lightning";
    ANIMATION_ID2[ANIMATION_ID2["mountain_pillar_activated"] = 90] = "mountain_pillar_activated";
    return ANIMATION_ID2;
  })(ANIMATION_ID || {});
  var ANIMATION_RUNNING_VALUES = {
    [0 /* hero_attack */]: 0,
    [1 /* hero_attack_2 */]: 0,
    [2 /* hero_attack_3 */]: 0,
    [3 /* hero_run */]: 0,
    [4 /* hero_run_right */]: 0,
    [5 /* hero_run_left */]: 0,
    [7 /* hero_walk_left */]: 0,
    [6 /* hero_walk_right */]: 0,
    [9 /* hero_death */]: 0,
    [8 /* hero_hurt */]: 0,
    [10 /* hero_idle */]: 0,
    [13 /* hero_teleportation */]: 0,
    [11 /* hero_second_idle */]: 0,
    [12 /* hero_special_attack */]: 0,
    [14 /* learning_god_walk_left */]: 0,
    [15 /* learning_god_idle */]: 0,
    [16 /* learning_god_open_course */]: 0,
    [17 /* mountain_god_attack */]: 0,
    [21 /* mountain_god_run */]: 0,
    [22 /* mountain_god_idle */]: 0,
    [18 /* mountain_god_hurt */]: 0,
    [23 /* mountain_god_move */]: 0,
    [24 /* male_orc_idle */]: 0,
    [25 /* female_orc_idle */]: 0,
    [19 /* mountain_god_hurt_from_special_attack */]: 0,
    [20 /* mountain_god_teleportation */]: 0,
    [27 /* stop_time */]: 0,
    [26 /* stop */]: 0,
    [28 /* cancel_stop_time */]: 0,
    [29 /* ghost_opponent_idle */]: 0,
    [30 /* ghost_opponent_run */]: 0,
    [31 /* ghost_opponent_attack */]: 0,
    [32 /* ghost_opponent_death */]: 0,
    [33 /* ghost_opponent_move */]: 0,
    [34 /* hammer_opponent_idle */]: 0,
    [35 /* hammer_opponent_run */]: 0,
    [36 /* hammer_opponent_attack */]: 0,
    [37 /* hammer_opponent_special_attack */]: 0,
    [38 /* hammer_opponent_special_attack2 */]: 0,
    [39 /* hammer_opponent_death */]: 0,
    [41 /* hammer_opponent_move */]: 0,
    [42 /* hammer_opponent_taunt */]: 0,
    [40 /* hammer_opponent_death_from_special_attack */]: 0,
    [65 /* orc_opponent_idle */]: 0,
    [66 /* orc_opponent_run */]: 0,
    [67 /* orc_opponent_attack */]: 0,
    [68 /* orc_opponent_death */]: 0,
    [69 /* orc_opponent_move */]: 0,
    [70 /* dwarf_opponent_idle */]: 0,
    [71 /* dwarf_opponent_run */]: 0,
    [72 /* dwarf_opponent_attack */]: 0,
    [73 /* dwarf_opponent_death */]: 0,
    [74 /* dwarf_opponent_move */]: 0,
    [77 /* dragon_fly_right */]: 0,
    [78 /* dragon_fly_left */]: 0,
    [43 /* golem_opponent_idle */]: 0,
    [44 /* golem_opponent_run */]: 0,
    [45 /* golem_opponent_attack */]: 0,
    [46 /* golem_opponent_death */]: 0,
    [47 /* golem_opponent_death_from_special_attack */]: 0,
    [48 /* golem_opponent_move */]: 0,
    [49 /* golem_master_transformation */]: 0,
    [50 /* golem_master_idle */]: 0,
    [51 /* pnj1_transformation */]: 0,
    [52 /* pnj1_transformation2 */]: 0,
    [53 /* pnj2_idle */]: 0,
    [54 /* king_opponent_idle */]: 0,
    [55 /* king_opponent_run */]: 0,
    [56 /* king_opponent_attack */]: 0,
    [57 /* king_opponent_death */]: 0,
    [58 /* king_opponent_move */]: 0,
    [59 /* witch_opponent_idle */]: 0,
    [60 /* witch_opponent_run */]: 0,
    [61 /* witch_opponent_attack */]: 0,
    [62 /* witch_opponent_death */]: 0,
    [64 /* witch_opponent_move */]: 0,
    [79 /* camera_left_to_right */]: 0,
    [80 /* camera_right_to_left */]: 0,
    [81 /* character_left_to_right_move */]: 0,
    [82 /* hero_sword_slash */]: 0,
    [83 /* hero_transformation_pre_run */]: 0,
    [84 /* hero_transformation_run */]: 0,
    [85 /* hero_transformation_hurt */]: 0,
    [86 /* hero_transformation_attack */]: 0,
    [76 /* pike_man_open_gate */]: 0,
    [75 /* pike_man_idle */]: 0,
    [87 /* boss_idle */]: 0,
    [88 /* boss_attack */]: 0,
    [89 /* lightning */]: 0,
    [90 /* mountain_pillar_activated */]: 0
  };
  var AnimationRequest = class {
    constructor(animation, callBack) {
      this.animation = animation;
      this.callBack = callBack;
    }
  };
  var APP_ELEMENTS_ANIMATION_QUEUE = {
    hero: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        3 /* hero_run */,
        7 /* hero_walk_left */,
        6 /* hero_walk_right */,
        3 /* hero_run */,
        0 /* hero_attack */,
        8 /* hero_hurt */,
        9 /* hero_death */,
        12 /* hero_special_attack */,
        10 /* hero_idle */,
        13 /* hero_teleportation */,
        26 /* stop */,
        27 /* stop_time */,
        85 /* hero_transformation_hurt */,
        83 /* hero_transformation_pre_run */,
        84 /* hero_transformation_run */,
        86 /* hero_transformation_attack */
      ]
    },
    enemy: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        31 /* ghost_opponent_attack */,
        30 /* ghost_opponent_run */,
        32 /* ghost_opponent_death */,
        33 /* ghost_opponent_move */
      ]
    },
    red_hammer_enemy: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        34 /* hammer_opponent_idle */,
        42 /* hammer_opponent_taunt */,
        35 /* hammer_opponent_run */,
        36 /* hammer_opponent_attack */,
        37 /* hammer_opponent_special_attack */,
        38 /* hammer_opponent_special_attack2 */,
        39 /* hammer_opponent_death */,
        40 /* hammer_opponent_death_from_special_attack */,
        20 /* mountain_god_teleportation */
      ]
    },
    orc_enemy: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        65 /* orc_opponent_idle */,
        66 /* orc_opponent_run */,
        67 /* orc_opponent_attack */,
        68 /* orc_opponent_death */
      ]
    },
    dwarf_enemy: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        70 /* dwarf_opponent_idle */,
        71 /* dwarf_opponent_run */,
        72 /* dwarf_opponent_attack */,
        73 /* dwarf_opponent_death */
      ]
    },
    golem_enemy: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        43 /* golem_opponent_idle */,
        44 /* golem_opponent_run */,
        45 /* golem_opponent_attack */,
        46 /* golem_opponent_death */,
        47 /* golem_opponent_death_from_special_attack */
      ]
    },
    king_enemy: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        54 /* king_opponent_idle */,
        55 /* king_opponent_run */,
        56 /* king_opponent_attack */,
        57 /* king_opponent_death */
      ]
    },
    witch_enemy: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        59 /* witch_opponent_idle */,
        61 /* witch_opponent_attack */,
        60 /* witch_opponent_run */,
        62 /* witch_opponent_death */,
        63 /* witch_opponent_death_from_special_attack */
      ]
    },
    learning_god: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        15 /* learning_god_idle */,
        14 /* learning_god_walk_left */,
        16 /* learning_god_open_course */
      ]
    },
    master: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        50 /* golem_master_idle */,
        49 /* golem_master_transformation */
      ]
    },
    mountainGod: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        22 /* mountain_god_idle */,
        17 /* mountain_god_attack */,
        22 /* mountain_god_idle */,
        23 /* mountain_god_move */,
        21 /* mountain_god_run */,
        18 /* mountain_god_hurt */
      ]
    },
    pnj1: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        51 /* pnj1_transformation */,
        52 /* pnj1_transformation2 */
      ]
    },
    pnj2: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        53 /* pnj2_idle */
      ]
    },
    pike_man: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        75 /* pike_man_idle */,
        76 /* pike_man_open_gate */
      ]
    },
    male_orc: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        24 /* male_orc_idle */
      ]
    },
    female_orc: {
      request_queue: [],
      current_animation: null,
      associated_animations: [
        25 /* female_orc_idle */
      ]
    }
  };
  var getAppIdByAnimationId = (animationId) => {
    for (const appId in APP_ELEMENTS_ANIMATION_QUEUE) {
      if (APP_ELEMENTS_ANIMATION_QUEUE.hasOwnProperty(appId)) {
        const element = APP_ELEMENTS_ANIMATION_QUEUE[appId];
        if (element.associated_animations.includes(animationId)) {
          return appId;
        }
      }
    }
    return false;
  };
  var fullScreen = false;
  var timeManipulationToggle = () => {
    if (!fullScreen) {
      document.getElementsByTagName("body")[0].requestFullscreen();
      fullScreen = true;
    }
    if (!gameLaunched || window.innerWidth > 1e3 || !hardMode) return;
    if (runStopped) {
      resumeRun();
    } else {
      stopRun();
    }
  };
  var MapSet = class {
    constructor(imagePath, velocity, zIndex, lastSet) {
      this.imagePath = imagePath;
      this.velocity = velocity;
      this.maps = [lastSet ? createElementMapBlockCenter(0, imagePath, zIndex) : createMapBlock(0, imagePath, zIndex)];
    }
  };
  var createMapSet = (imagePath, velocity, zIndex = "1", lastSet) => {
    MAP_SETS.push(new MapSet(imagePath, velocity, zIndex, lastSet));
  };
  var createElementMapBlockCenter = (left, imagePath, zIndex) => {
    const currentIndex = store.getState().persistedMap.currentIndex;
    store.dispatch(addElementOnScreen(currentIndex));
    const element = store.getState().persistedMap.elements[currentIndex];
    if (element) {
      const elementDiv = createMapElement(element);
      return createMapBlock(0, imagePath, zIndex, elementDiv);
    } else {
      return createMapBlock(0, imagePath, zIndex);
    }
  };
  var createMapElement = (element) => {
    return element.type === 1 /* form */ ? createFormElement(element) : element.type === 0 /* challenge */ ? createChallenge() : createCharacterElement(element);
  };
  var createPikeCharacterAndPrepareAnimations = () => {
    const pikeContainer = document.createElement("div");
    pikeContainer.classList.add("pike_man_container");
    const pikeImg = document.createElement("img");
    pikeImg.style.height = "200px";
    pikeImg.style.width = "200px";
    pikeImg.src = ASSETS_PATH_BASE + "/characters/enemies/dwarf/idle/1.png";
    pikeContainer.append(pikeImg);
    createPikeManCharacter(pikeImg);
    return pikeContainer;
  };
  var createElveCharactersAndPrepareAnimations = () => {
    const elvesVillage = createElvesVillage();
    return elvesVillage;
  };
  var createElvesAndDragonsCharactersAndPrepareAnimations = () => {
    const elvesAndDragonsCharacters = createElvesVillage();
    return elvesAndDragonsCharacters;
  };
  var createCharacterElement = (element) => {
    return element.name === 0 /* golem_master */ ? createMasterCharacterElementAndPrepareAnimations() : element.name === 2 /* pike_man */ ? createPikeCharacterAndPrepareAnimations() : element.name === 3 /* elves */ ? createElveCharactersAndPrepareAnimations() : element.name === 4 /* elves_and_dragon */ ? createElvesAndDragonsCharactersAndPrepareAnimations() : createMountainGodCharacterAndPrepareAnimations();
  };
  var createMountainGodCharacterAndPrepareAnimations = () => {
    specifyAndLaunchCinematic(2 /* SECOND */);
    const mountainGodPillar = createMoutainGodPilar();
    prepareMountainGodAnimations(mountainGodPillar.firstChild);
    return mountainGodPillar;
  };
  var prepareMountainGodAnimations = (element) => {
    enemyCurrentlyOnScreen = 0 /* RED_DWARF */;
    const pillarElement = new DefaultCharacter(element, 0 /* default */, mountainPillarAnimations);
    const checkForHeroMeeting = () => {
      if (element.parentElement.getBoundingClientRect().left - getHeroLeft() < window.innerWidth * 0.01) {
        setTimeout(
          () => {
            launchAnimation(pillarElement, 21 /* transformation */);
            setTimeout(
              launchMountainGodCinematic,
              5e3
            );
          },
          1e3
        );
        return;
      }
      requestAnimationFrame(
        checkForHeroMeeting
      );
    };
    checkForHeroMeeting();
  };
  var createMoutainGodPilar = () => {
    const pilarImg = document.createElement("img");
    const pilarContainer = document.createElement("div");
    pilarContainer.classList.add("mountain_obelisk_container");
    pilarContainer.classList.add("mountain_obelisk_container_cinematic");
    pilarContainer.id = "obelisk";
    pilarImg.src = ASSETS_PATH_BASE + "/items/god_obelisk/1.png";
    pilarContainer.append(pilarImg);
    return pilarContainer;
  };
  var habitationsIndex = 1;
  var createElvesVillage = () => {
    const elvesHouse = document.createElement("img");
    elvesHouse.id = "elves_habitation";
    const elveMage = document.createElement("img");
    elveMage.id = "elve_1";
    const elvesVillageContainer = document.createElement("div");
    elvesVillageContainer.classList.add("elves_village_container");
    elveMage.src = ASSETS_PATH_BASE + "/characters/neutral/elves/1/1.png";
    elvesHouse.src = ASSETS_PATH_BASE + `/items/habitations/myvillage${habitationsIndex}.png`;
    habitationsIndex++;
    if (habitationsIndex > 5) {
      habitationsIndex = 1;
    }
    elvesVillageContainer.append(elvesHouse);
    return elvesVillageContainer;
  };
  var createElementMapBlockStart = (left, imagePath, zIndex) => {
    store.dispatch(decreaseStartIndex());
    const startIndex = store.getState().persistedMap.startIndex;
    store.dispatch(addElementOnScreen(startIndex));
    const element = store.getState().persistedMap.elements[startIndex];
    if (element) {
      const elementDiv = createMapElement(element);
      return createMapBlock(left, imagePath, zIndex, elementDiv);
    } else {
      return createMapBlock(left, imagePath, zIndex);
    }
  };
  var createElementMapBlockEnd = (left, imagePath, zIndex) => {
    store.dispatch(increaseEndIndex());
    const endIndex = store.getState().persistedMap.endIndex;
    store.dispatch(addElementOnScreen(endIndex));
    const element = store.getState().persistedMap.elements[endIndex];
    if (element) {
      const elementDiv = createMapElement(element);
      return createMapBlock(left, imagePath, zIndex, elementDiv);
    } else {
      return createMapBlock(left, imagePath, zIndex);
    }
  };
  var lastBlockId = 0;
  var createMapBlock = (left, imagePath, zIndex = "1", element) => {
    lastBlockId++;
    const block = document.createElement("div");
    block.classList.add("mapBlock");
    if (currentCinematicMode === 1 /* FIRST */) {
      block.classList.add("cinematicMapBlock1");
    } else if (currentCinematicMode === 2 /* SECOND */) {
      block.classList.add("cinematicMapBlock2");
    }
    block.style.zIndex = zIndex;
    const backgroundImage = document.createElement("img");
    backgroundImage.src = imagePath;
    block.append(backgroundImage);
    block.style.position = "absolute";
    block.style.left = `${left}px`;
    block.onclick = (event) => timeManipulationToggle();
    block.id = `${lastBlockId}`;
    document.getElementsByTagName("body")[0].append(block);
    const createBlockImages = () => {
    };
    const createBlockImage = (leftPosition, src) => {
      const blockImage = document.createElement("img");
      blockImage.classList.add("blockImage");
      blockImage.style.left = leftPosition.toString();
      return blockImage;
    };
    if (element) {
      block.append(element);
    }
    return block;
  };
  var getFrontMapElementAddedPixelsAfterCameraMovement = (direction, velocity) => {
    return (direction === 0 /* LEFT_TO_RIGHT */ ? -1 : 1) * velocity * (transformed ? 1.5 : 1) * (superSpeedOn ? CAMERA_SUPER_SPEED_MULTIPLICATOR : 0.8) / 4 * bonusSpeed;
  };
  var moveCamera = (direction, previousFrameTimestamp, mapSetIndex) => {
    const cameraAnimation = direction === 0 /* LEFT_TO_RIGHT */ ? 79 /* camera_left_to_right */ : 80 /* camera_right_to_left */;
    if (ANIMATION_RUNNING_VALUES[cameraAnimation] === 0 || ANIMATION_RUNNING_VALUES[cameraAnimation] > 1) {
      return;
    }
    const currentFrameTimeStamp = Date.now();
    const diff = currentFrameTimeStamp - previousFrameTimestamp;
    const mapSet = MAP_SETS[mapSetIndex];
    for (let i = 0; i < mapSet.maps.length; i++) {
      const map = mapSet.maps[i];
      const addedPixelsPerFrame = getFrontMapElementAddedPixelsAfterCameraMovement(direction, mapSet.velocity);
      if (nextEnemyDistanceFromTheRightOfTheScreenInPixels > 0) {
        nextEnemyDistanceFromTheRightOfTheScreenInPixels += diff * addedPixelsPerFrame;
      }
      map.style.left = `${map.getBoundingClientRect().left + diff * addedPixelsPerFrame}px`;
    }
    requestAnimationFrame(() => moveCamera(direction, currentFrameTimeStamp, mapSetIndex));
  };
  var ALGEBRA_INTRO_2 = {
    title: "Algebra Basics",
    good: [
      new Answer("A variable is a symbol for an unknown value", true),
      new Answer("The graph of a quadratic function is a parabola", true),
      new Answer("A constant is a number that doesn\u2019t change", true),
      new Answer("A coefficient is a number multiplying a variable", true),
      new Answer("An equation shows two expressions are equal", true),
      new Answer("A term is a part of an expression separated by + or -", true),
      new Answer("Like terms have the same variable and power", true),
      new Answer("A polynomial is made of terms combined by + or -", true),
      new Answer("A monomial has one term", true),
      new Answer("A binomial has two terms", true),
      new Answer("A trinomial has three terms", true),
      new Answer("The degree of a polynomial is the highest exponent", true),
      new Answer("Factoring is rewriting an expression as products", true),
      new Answer("Linear equations have the form ax + b = c", true),
      new Answer("A function relates each input to one output", true),
      new Answer("Quadratic equations have the form ax^2 + bx + c = 0", true),
      new Answer("Distributive property: a(b + c) = ab + ac", true),
      new Answer("The zero-product property: if ab = 0, then a = 0 or b = 0", true),
      new Answer("An inequality compares two expressions", true),
      new Answer("An exponent tells how many times to multiply a number by itself", true),
      new Answer("A solution is a value that makes an equation true", true),
      new Answer("A system of equations has more than one equation", true),
      new Answer("The slope of a line is rise over run", true),
      new Answer("Parallel lines have the same slope", true)
    ],
    bad: [
      new Answer("A variable is a constant number", false),
      new Answer("The graph of a linear expression is V shaped", false),
      new Answer("A constant can change", false),
      new Answer("A coefficient divides a variable", false),
      new Answer("An equation only has one side", false),
      new Answer("A term has to include two variables", false),
      new Answer("Like terms have different variables", false),
      new Answer("A polynomial has only one term", false),
      new Answer("A monomial has two terms", false),
      new Answer("A binomial has three terms", false),
      new Answer("A trinomial has four terms", false),
      new Answer("The degree of a polynomial is the number of terms", false),
      new Answer("Factoring adds terms together", false),
      new Answer("Linear equations always have a squared variable", false),
      new Answer("A function can have multiple outputs for one input", false),
      new Answer("Quadratic equations have no exponents", false),
      new Answer("Distributive property is about dividing terms", false),
      new Answer("Zero-product property applies to addition", false),
      new Answer("An inequality always has an equal sign", false),
      new Answer("An exponent decreases a number", false),
      new Answer("A solution is any random number", false),
      new Answer("A system of equations only has one equation", false),
      new Answer("The slope of a line is horizontal distance", false),
      new Answer("Parallel lines intersect at one point", false)
    ]
  };
  var launchAnimationAndDeclareItLaunched = (gameElement, throttleNum, extension, spriteBase, spriteIndex, max, min, loop, animationId, endOfAnimationCallback) => {
    if (ANIMATION_RUNNING_VALUES[animationId] >= 1) {
      return;
    }
    ANIMATION_RUNNING_VALUES[animationId]++;
    const animationCallback = () => {
      launchCharacterAnimation(
        gameElement,
        throttleNum,
        extension,
        spriteBase,
        spriteIndex,
        max,
        min,
        loop,
        animationId
      );
    };
    const elementAssociatedWithThisAnimation = getAppIdByAnimationId(animationId);
    if (elementAssociatedWithThisAnimation) {
      const animationRequestCallback = () => {
        if (APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation].current_animation) {
          requestAnimationFrame(animationRequestCallback);
          return;
        }
        APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation].current_animation = animationId;
        animationCallback();
      };
      if (APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation].current_animation) {
        APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation].request_queue.unshift(
          new AnimationRequest(animationId, animationRequestCallback)
        );
        return;
      }
      APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation].current_animation = animationId;
    }
    animationCallback();
  };
  var launchCharacterAnimation = (characterElement, throttleNum, extension, spriteBase, spriteIndex, max, min, loop, animationId, endOfAnimationCallback, lastExecutionTimeStamp) => {
    if (gameFinished) {
      return;
    }
    if (!ANIMATION_RUNNING_VALUES[animationId] || ANIMATION_RUNNING_VALUES[animationId] > 1) {
      return;
    }
    const elementAssociatedWithThisAnimation = getAppIdByAnimationId(animationId);
    if (elementAssociatedWithThisAnimation) {
      if (APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation].current_animation !== animationId) {
        return;
      }
      const requestQueue = APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation].request_queue;
      if (requestQueue.length) {
        APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation].current_animation = null;
        initAnimation(animationId);
        const firstQueueElement = requestQueue.pop();
        firstQueueElement == null ? void 0 : firstQueueElement.callBack();
      }
    }
    const newExecutionTimeStamp = Date.now();
    if ((animationId === 3 /* hero_run */ || animationId === 7 /* hero_walk_left */ || animationId === 6 /* hero_walk_right */ || animationId === 10 /* hero_idle */ || animationId === 13 /* hero_teleportation */ || animationId === 12 /* hero_special_attack */ || animationId === 11 /* hero_second_idle */ || animationId === 9 /* hero_death */ || animationId === 89 /* lightning */ || animationId === 34 /* hammer_opponent_idle */ || animationId === 39 /* hammer_opponent_death */ || animationId === 62 /* witch_opponent_death */ || animationId === 63 /* witch_opponent_death_from_special_attack */ || animationId === 36 /* hammer_opponent_attack */ || animationId === 37 /* hammer_opponent_special_attack */ || animationId === 38 /* hammer_opponent_special_attack2 */ || animationId === 65 /* orc_opponent_idle */ || animationId === 67 /* orc_opponent_attack */ || animationId === 70 /* dwarf_opponent_idle */ || animationId === 72 /* dwarf_opponent_attack */ || animationId === 43 /* golem_opponent_idle */ || animationId === 45 /* golem_opponent_attack */ || animationId === 46 /* golem_opponent_death */ || animationId === 68 /* orc_opponent_death */ || animationId === 73 /* dwarf_opponent_death */ || animationId === 47 /* golem_opponent_death_from_special_attack */ || animationId === 44 /* golem_opponent_run */ || animationId === 60 /* witch_opponent_run */ || animationId === 35 /* hammer_opponent_run */ || animationId === 42 /* hammer_opponent_taunt */ || animationId === 40 /* hammer_opponent_death_from_special_attack */ || animationId === 54 /* king_opponent_idle */ || animationId === 56 /* king_opponent_attack */ || animationId === 59 /* witch_opponent_idle */ || animationId === 61 /* witch_opponent_attack */ || animationId === 77 /* dragon_fly_right */ || animationId === 78 /* dragon_fly_left */ || animationId === 15 /* learning_god_idle */ || animationId === 16 /* learning_god_open_course */ || animationId === 14 /* learning_god_walk_left */ || animationId === 17 /* mountain_god_attack */ || animationId === 22 /* mountain_god_idle */ || animationId === 20 /* mountain_god_teleportation */ || animationId === 21 /* mountain_god_run */ || animationId === 18 /* mountain_god_hurt */ || animationId === 19 /* mountain_god_hurt_from_special_attack */ || animationId === 49 /* golem_master_transformation */ || animationId === 50 /* golem_master_idle */ || animationId === 90 /* mountain_pillar_activated */ || animationId === 51 /* pnj1_transformation */ || animationId === 52 /* pnj1_transformation2 */ || animationId === 53 /* pnj2_idle */ || animationId === 75 /* pike_man_idle */ || animationId === 76 /* pike_man_open_gate */ || animationId === 83 /* hero_transformation_pre_run */ || animationId === 84 /* hero_transformation_run */ || animationId === 85 /* hero_transformation_hurt */ || animationId === 86 /* hero_transformation_attack */ || animationId === 24 /* male_orc_idle */ || animationId === 25 /* female_orc_idle */) && lastExecutionTimeStamp) {
      const diff = newExecutionTimeStamp - lastExecutionTimeStamp;
      const minimumTimeInMsBetweenFrames = animationId === 3 /* hero_run */ && superSpeedOn ? ANIMATION_HERO_RUN_SUPER_SPEED_DURATION_BETWEEN_FRAMES_IN_MS : animationId === 7 /* hero_walk_left */ ? 150 : animationId === 89 /* lightning */ ? 125 : animationId === 6 /* hero_walk_right */ ? 150 : animationId === 10 /* hero_idle */ ? 225 : animationId === 13 /* hero_teleportation */ ? 120 : animationId === 9 /* hero_death */ ? 70 : animationId === 12 /* hero_special_attack */ ? 30 : animationId === 11 /* hero_second_idle */ ? 400 : animationId === 39 /* hammer_opponent_death */ ? 100 : animationId === 46 /* golem_opponent_death */ ? 80 : animationId === 62 /* witch_opponent_death */ ? 100 : animationId === 63 /* witch_opponent_death_from_special_attack */ ? 40 : animationId === 40 /* hammer_opponent_death_from_special_attack */ ? 40 : animationId === 47 /* golem_opponent_death_from_special_attack */ ? 40 : animationId === 34 /* hammer_opponent_idle */ ? 130 : animationId === 42 /* hammer_opponent_taunt */ ? 100 : animationId === 65 /* orc_opponent_idle */ ? 80 : animationId === 43 /* golem_opponent_idle */ ? 110 : animationId === 45 /* golem_opponent_attack */ ? 120 : animationId === 44 /* golem_opponent_run */ ? 130 : animationId === 60 /* witch_opponent_run */ ? 150 : animationId === 35 /* hammer_opponent_run */ ? 50 : animationId === 59 /* witch_opponent_idle */ ? 90 : animationId === 61 /* witch_opponent_attack */ ? 120 : animationId === 54 /* king_opponent_idle */ ? 115 : animationId === 56 /* king_opponent_attack */ ? 50 : animationId === 70 /* dwarf_opponent_idle */ ? 80 : animationId === 36 /* hammer_opponent_attack */ ? 100 / (enemyOnScreenAttackIndex === 2 ? CAMERA_SUPER_SPEED_MULTIPLICATOR : 1) : animationId === 37 /* hammer_opponent_special_attack */ ? 100 : animationId === 38 /* hammer_opponent_special_attack2 */ ? 100 : animationId === 78 /* dragon_fly_left */ ? 150 : animationId === 77 /* dragon_fly_right */ ? 150 : animationId === 15 /* learning_god_idle */ ? 90 : animationId === 16 /* learning_god_open_course */ ? 100 : animationId === 14 /* learning_god_walk_left */ ? 100 : animationId === 21 /* mountain_god_run */ ? 70 : animationId === 17 /* mountain_god_attack */ ? 100 : animationId === 50 /* golem_master_idle */ ? 120 : animationId === 49 /* golem_master_transformation */ ? 120 : animationId === 90 /* mountain_pillar_activated */ ? 100 : animationId === 22 /* mountain_god_idle */ ? 140 : animationId === 18 /* mountain_god_hurt */ ? 100 : animationId === 19 /* mountain_god_hurt_from_special_attack */ ? 60 : animationId === 20 /* mountain_god_teleportation */ ? 60 : animationId === 51 /* pnj1_transformation */ ? 200 : animationId === 52 /* pnj1_transformation2 */ ? 250 : animationId === 53 /* pnj2_idle */ ? 130 : animationId === 75 /* pike_man_idle */ ? 100 : animationId === 76 /* pike_man_open_gate */ ? 100 : animationId === 83 /* hero_transformation_pre_run */ ? 100 : animationId === 84 /* hero_transformation_run */ ? 40 : animationId === 86 /* hero_transformation_attack */ ? 50 : animationId === 85 /* hero_transformation_hurt */ ? 30 : animationId === 24 /* male_orc_idle */ ? 80 : animationId === 25 /* female_orc_idle */ ? 80 : ANIMATION_HERO_RUN_DURATION_BETWEEN_FRAMES_IN_MS / bonusSpeed;
      if (diff < minimumTimeInMsBetweenFrames) {
        return requestAnimationFrame(
          () => launchCharacterAnimation(
            characterElement,
            throttleNum,
            extension,
            spriteBase,
            spriteIndex,
            max,
            min,
            loop,
            animationId,
            () => {
            },
            lastExecutionTimeStamp
          )
        );
      }
    }
    throttleNum = 0;
    if (spriteIndex === max) {
      if (loop === false) {
        ANIMATION_RUNNING_VALUES[animationId] = 0;
        const elementAssociatedWithThisAnimation2 = getAppIdByAnimationId(animationId);
        if (elementAssociatedWithThisAnimation2) {
          if (APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation2].current_animation !== animationId) {
            return;
          }
          APP_ELEMENTS_ANIMATION_QUEUE[elementAssociatedWithThisAnimation2].current_animation = null;
        }
        if (endOfAnimationCallback) {
          endOfAnimationCallback();
        }
        return;
      }
      spriteIndex = min;
    } else {
      spriteIndex++;
    }
    if (!characterElement) {
      interruptAnimation(animationId);
      return;
    }
    characterElement.src = `${spriteBase}/${spriteIndex}.${extension}`;
    requestAnimationFrame(
      () => launchCharacterAnimation(
        characterElement,
        throttleNum,
        extension,
        spriteBase,
        spriteIndex,
        max,
        min,
        loop,
        animationId,
        () => {
        },
        newExecutionTimeStamp
      )
    );
  };
  var initAnimation = (animationId) => {
    ANIMATION_RUNNING_VALUES[animationId] = 0;
  };
  var initAllAnimations = () => {
    ANIMATION_RUNNING_VALUES[0 /* hero_attack */] = 0;
    ANIMATION_RUNNING_VALUES[3 /* hero_run */] = 0;
    ANIMATION_RUNNING_VALUES[9 /* hero_death */] = 0;
    ANIMATION_RUNNING_VALUES[8 /* hero_hurt */] = 0;
    ANIMATION_RUNNING_VALUES[10 /* hero_idle */] = 0;
    ANIMATION_RUNNING_VALUES[30 /* ghost_opponent_run */] = 0;
    ANIMATION_RUNNING_VALUES[32 /* ghost_opponent_death */] = 0;
    ANIMATION_RUNNING_VALUES[33 /* ghost_opponent_move */] = 0;
    ANIMATION_RUNNING_VALUES[79 /* camera_left_to_right */] = 0;
    ANIMATION_RUNNING_VALUES[80 /* camera_right_to_left */] = 0;
    ANIMATION_RUNNING_VALUES[81 /* character_left_to_right_move */] = 0;
    ANIMATION_RUNNING_VALUES[83 /* hero_transformation_pre_run */] = 0;
    ANIMATION_RUNNING_VALUES[84 /* hero_transformation_run */] = 0;
    ANIMATION_RUNNING_VALUES[85 /* hero_transformation_hurt */] = 0;
    ANIMATION_RUNNING_VALUES[87 /* boss_idle */] = 0;
    ANIMATION_RUNNING_VALUES[88 /* boss_attack */] = 0;
  };
  var turnHeroTransformationOff = () => {
    transformed = false;
    runAudio.playbackRate = 1;
    transformationOffAudio.play();
    progressBar.style.display = "flex";
    transformedEpicAudio.pause();
    transformedEpicAudio.currentTime = 0;
    electricityAudio.currentTime = 0;
    epicAudio.currentTime = 0;
    setTimeout(() => {
      electricityAudio.volume = 0;
    }, 1e3);
    setTimeout(() => {
    }, 4e3);
    launchHeroRunAnimation();
  };
  var updateAttackIndex = () => {
    attackIndex++;
    if (attackIndex > 2) {
      attackIndex = 0;
    }
  };
  var launchAttack = (special = false) => {
    if (invisible || !heroIsAlive || runStopped) {
      return;
    }
    if (transformed) {
      laserdAudio.play();
      laserdAudio.currentTime = 0;
    } else if (special) {
      flameThrowerAudio.play();
      flameThrowerAudio.currentTime = 0;
    } else {
      swordAudio.play();
      swordAudio.currentTime = 0;
    }
    if (!special) {
      if (transformed) {
        launchAnimation(heroCharacter, 5 /* transformed_attack */, false);
      } else {
        launchAnimation(heroCharacter, attackIndex === 0 ? 0 /* attack */ : attackIndex === 1 ? 1 /* attack_2 */ : 2 /* attack_3 */, false);
        updateAttackIndex();
      }
    } else {
      launchAnimation(heroCharacter, 3 /* specialAttack */, false);
      specialMoveIndicator.style.display = "none";
      lightningImg.style.opacity = "0.6";
      setTimeout(
        () => {
          lightningImg.style.opacity = "1";
        },
        660
      );
    }
    const enemyCanBeHit = (enemy) => {
      const enemyLeft = getMountainGodRealLeft(enemy) * (special ? 1.1 : 1.2);
      return getEnemyRealRight(enemy.character.element.parentElement) > getHeroLeft() && enemyLeft < getHeroLeft() + swordReach && !enemy.hurt;
    };
    ennemiesOnScreen.forEach((enemy) => {
      if (!enemyCanBeHit(enemy)) {
        return;
      }
      enemy.hurt = true;
      if (!enemy.answer.true) {
        attackWrongEnemy(enemy, special);
      } else {
        killRightEnemyAndUpdateScore(enemy, special);
      }
    });
    if (preTransformed || !heroIsAlive) {
      return;
    }
    clearTimeoutAndLaunchNewOne(
      0 /* HERO */,
      setTimeout(() => {
        launchHeroRunAnimation();
      }, special ? 500 : transformed ? 230 : 350)
    );
  };
  window.tryAgain = tryAgain;
  var goFullScreen = (event) => {
    document.documentElement.requestFullscreen();
  };
  window.launchAttack = (event) => {
    if (!gameLaunched) {
      launchGame();
      return;
    }
    launchAttack();
  };
  window.goFullScreen = goFullScreen;
  var clearTimeoutAndLaunchNewOne = (timeoutId, timeout) => {
    GAME_TIMEOUTS[timeoutId].forEach((gameTimout) => clearTimeout(gameTimout));
    GAME_TIMEOUTS[timeoutId] = [timeout];
  };
  var enemyOnScreenAttackIndex = 0;
  var createMountainGod = (cinematic = false) => {
    const redDwarfContainer = document.createElement("div");
    const redDwarfImg = document.createElement("img");
    redDwarfContainer.append(redDwarfImg);
    return new DefaultCharacter(redDwarfImg, 0 /* default */, redDwarfAnimations);
  };
  var launchMountainGodCinematic = () => {
    const thunder = document.getElementById("thunder_audio");
    thunder.play();
    const mountainGodCharacter = createMountainGod(true);
    setTimeout(
      () => {
        launchAnimation(mountainGodCharacter, 23 /* teleportation */, false);
        setTimeout(
          () => {
            launchAnimation(mountainGodCharacter, 4 /* specialAttack2 */, false);
            setTimeout(
              () => {
                launchAnimation(mountainGodCharacter, 17 /* idle */);
              },
              1600
            );
            setTimeout(
              () => {
                setTimeout(
                  () => {
                    const god = document.getElementById("god_audio");
                    god.play();
                    setTimeout(
                      () => {
                        launchAnimation(mountainGodCharacter, 23 /* teleportation */, false);
                        setTimeout(
                          () => {
                            document.getElementById("obelisk").style.left = `${document.getElementById("obelisk").getBoundingClientRect().left + window.innerWidth * 0.02}px`;
                            quitCinematic();
                            setTimeout(
                              () => {
                                launchChallenge("677e814577322467895fd15c");
                              },
                              2e3
                            );
                          },
                          2e3
                        );
                      },
                      8e3
                    );
                  },
                  700
                );
              },
              700
            );
          },
          360
        );
      },
      1e3
    );
  };
  var currentHeroDirection = 0 /* LEFT_TO_RIGHT */;
  var heroMoving = false;
  var enemyOnScreen = false;
  var teleportingEnemyApparitionIndex = 0;
  var isEnemyOnScreen = (enemy) => {
    let enemyOnScreen2 = false;
    ennemiesOnScreen.forEach(
      (onScreenEnemy) => {
        if (onScreenEnemy === enemy) {
          enemyOnScreen2 = true;
        }
      }
    );
    return enemyOnScreen2;
  };
  var launchAndMoveEnemy = (enemy, throttleNum = 0, previousTimeStamp, distanceFromTheRightOfTheScreenInPixels) => {
    const currentTimeStamp = Date.now();
    const diff = currentTimeStamp - previousTimeStamp;
    throttleNum = 0;
    if (!isEnemyOnScreen(enemy)) {
      return;
    }
    const enemyAddedPixelsPerFrameDuringMovement = 4 * (runningPointReached ? 1.4 : 1) * (superSpeedOn ? CAMERA_SUPER_SPEED_MULTIPLICATOR : 1) * (diff / 5) * bonusSpeed;
    if (distanceFromTheRightOfTheScreenInPixels > 0) {
      distanceFromTheRightOfTheScreenInPixels -= enemyAddedPixelsPerFrameDuringMovement;
      updateDistanceWithNextEnemyIndicator(distanceFromTheRightOfTheScreenInPixels);
    } else {
      const moveEnemy = () => {
        const enemyContainer = enemy.character.element.parentElement;
        if (!enemyContainer) {
          return;
        }
        const updatedEnemyContainerLeft = `${Math.round(
          enemyContainer.getBoundingClientRect().left - enemyAddedPixelsPerFrameDuringMovement
        )}px`;
        enemyContainer.style.left = updatedEnemyContainerLeft;
      };
      const enemyMovementAnimation = getCharacterAnimationAccordingToType(enemy.character, 19 /* movement */);
      if (ANIMATION_RUNNING_VALUES[enemyMovementAnimation.id] !== 1 || !enemy.character.element) {
        return;
      }
      if (enemyCurrentlyOnScreen === 0 /* RED_DWARF */ && teleportingEnemyApparitionIndex === 0) {
        teleportingEnemyApparitionIndex++;
        const makeEnemyAppear = () => {
          if (!enemy.character.element.parentElement) {
            return;
          }
          enemy.character.element.parentElement.classList.remove("red_dwarf_container_before_apparition");
          launchAnimation(enemy.character, 23 /* teleportation */, false);
        };
        makeEnemyAppear();
        setTimeout(
          () => {
            launchAnimation(enemy.character, 8 /* run */);
            enemy.character.element.src = ASSETS_PATH_BASE + "/characters/enemies/dwarf/idle/1.png";
            launchAndMoveEnemy(enemy, throttleNum, currentTimeStamp, distanceFromTheRightOfTheScreenInPixels);
          },
          540
        );
        return;
      } else {
        moveEnemy();
      }
    }
    requestAnimationFrame(() => launchAndMoveEnemy(enemy, throttleNum, currentTimeStamp, distanceFromTheRightOfTheScreenInPixels));
  };
  var transformIfRequired = () => {
    if (rewardStreak >= TRANSFORMATION_THRESHOLD && !transformed) {
      rewardStreak = 0;
      updateTransformationProgressBarDisplay();
      if (hardMode) {
      }
    }
  };
  var killRightEnemyAndUpdateScore = (enemy, fromSpecialAttack) => {
    killEnemy(enemy, fromSpecialAttack);
    rewardHero();
    transformIfRequired();
  };
  var turnHeroSpecialModeOff = () => {
    store.dispatch(setHeroMode(0 /* normal */));
    specialMoveIndicator.style.display = "none";
    if (specialMoveTimer) {
      specialMoveTimer.style.display = "none";
    }
  };
  var updateSpecialModeDisplay = (value) => {
    if (!specialMoveTimer) {
      return;
    }
    specialMoveTimer.innerHTML = value.toString();
  };
  var switchToSpecialModeAndLaunchSpecialModeTimeout = () => {
    specialMoveIndicator.style.display = "flex";
    store.dispatch(setHeroMode(1 /* special */));
    if (specialMoveTimer) {
      specialMoveTimer.style.display = "flex";
    }
    launchHeroSpecialTimeout(SPECIAL_MODE_MAX_VALUE);
  };
  var launchHeroSpecialTimeout = (timerValue) => {
    timerValue--;
    if (timerValue === 0) {
      turnHeroSpecialModeOff();
      return;
    }
    updateSpecialModeDisplay(timerValue);
    setTimeout(
      () => launchHeroSpecialTimeout(timerValue),
      1e3
    );
  };
  var updateHeroProgress = () => {
    const totalNumberOfQuestions = 28;
    const scoreDividedByTotalNumberOfQuestions = score / totalNumberOfQuestions;
    setProgress(scoreDividedByTotalNumberOfQuestions * 100);
  };
  var urlParams = new URLSearchParams(window.location.search);
  var challengeIndexParam = urlParams.get("challengeIndex");
  var challengeIndex = challengeIndexParam !== null ? parseInt(challengeIndexParam, 10) : null;
  var rewardHero = () => {
    const bonus_ratio = transformed ? TRANSFORMED_BONUS_RATIO : 1;
    if (!transformed) {
      rewardStreak++;
      updateTransformationProgressBarDisplay();
      if (rewardStreak === 5) {
        switchToSpecialModeAndLaunchSpecialModeTimeout();
      }
    }
    score += bonus_ratio * (transformed ? 2 : REWARD_UNIT);
    updateScoreDisplay();
    updateHeroProgress();
    displayReward("Congrats! You destroyed a good answer!");
    if (transformed) {
      displayTransformationKillReward(
        `Transformation bonus reward! X${TRANSFORMED_BONUS_RATIO}`
      );
    }
  };
  var getGradeFromScore = () => {
    const totalNumberOfQuestions = 82;
    const scoreDividedByTotalNumberOfQuestions = score / totalNumberOfQuestions;
    if (scoreDividedByTotalNumberOfQuestions < 0.75) {
      return "B";
    } else {
      return "A";
    }
  };
  var updateScoreDisplay = () => {
    const grade = getChallengeGrade();
    if (grade) {
      scoreValue.innerHTML = grade.toString();
      topScoreValue.innerHTML = getGradeFromScore();
    }
  };
  var attackWrongEnemy = (enemy, fromSpecialAttack) => {
    scoreMalusContainer.style.display = "flex";
    lifePoints.value--;
    checkForHerosDeath();
    rewardStreak = 0;
    specialMoveIndicator.style.display = "none";
    updateTransformationProgressBarDisplay();
    setTimeout(
      () => {
        killHero();
      },
      200
    );
    displayMalus("MALUS! Wrong enemy killed!");
  };
  var displayMalus = (content) => {
    if (currentMalusContainerTimeout) {
      clearTimeout(currentMalusContainerTimeout);
      currentMalusContainerTimeout = null;
    }
    scoreMalusContainer.style.display = "flex";
    currentMalusContainerTimeout = setTimeout(() => {
      scoreMalusDetail.innerHTML = "";
      scoreMalusContainer.style.display = "none";
    }, 2e3);
  };
  var hideMalus = () => {
    hideReward();
    if (currentMalusContainerTimeout) {
      clearTimeout(currentMalusContainerTimeout);
      currentMalusContainerTimeout = null;
    }
    scoreMalusDetail.innerHTML = "";
    scoreMalusContainer.style.display = "none";
  };
  var displayReward = (content) => {
    hideMalus();
    if (currentRewardContainerTimeout) {
      clearTimeout(currentRewardContainerTimeout);
      currentRewardContainerTimeout = null;
    }
    scoreRewardContainer.style.display = "flex";
    displaySoundEffectImage();
    currentRewardContainerTimeout = setTimeout(() => {
      scoreRewardDetail.innerHTML = "";
      scoreRewardContainer.style.display = "none";
    }, 2e3);
  };
  var displayTransformationKillReward = (content) => {
    const transformationRewardContainer = document.getElementById(
      "transformed_hero_bonus_reward_container"
    );
    transformationRewardContainer.style.display = "flex";
    if (currentTransformationRewardContainerTimeout) {
      clearTimeout(currentTransformationRewardContainerTimeout);
      currentTransformationRewardContainerTimeout = null;
    }
    currentRewardContainerTimeout = setTimeout(() => {
      transformationRewardContainer.style.display = "none";
    }, REWARD_TIMEOUT_DURATION);
  };
  var hideReward = () => {
  };
  var killEnemy = (enemy, fromSpecialAttack) => {
    const launchExplosion = () => {
      bombAudio.play();
      bombAudio.currentTime = 0;
      if (enemyCurrentlyOnScreen === 0 /* RED_DWARF */) {
        if (!fromSpecialAttack) {
          interruptAnimation(21 /* mountain_god_run */);
          interruptAnimation(17 /* mountain_god_attack */);
          interruptAnimation(34 /* hammer_opponent_idle */);
          enemy.character.element.src = ASSETS_PATH_BASE + "/characters/enemies/dwarf/death/teleport/1.png";
          setTimeout(
            () => {
              launchAnimation(enemy.character, 23 /* teleportation */, false);
            },
            200
          );
        } else {
          enemy.character.element.style.opacity = "0";
          interruptAnimation(36 /* hammer_opponent_attack */);
          interruptAnimation(34 /* hammer_opponent_idle */);
          interruptAnimation(42 /* hammer_opponent_taunt */);
          setTimeout(
            () => {
              launchAnimation(enemy.character, 23 /* teleportation */, false);
              enemy.character.element.style.opacity = "1";
            },
            500
          );
          const explosionImg = document.getElementById("explosion_img_small");
          launchAnimationAndDeclareItLaunched(
            explosionImg,
            0,
            "png",
            "assets/challenge/explosion",
            1,
            12,
            1,
            false,
            47 /* golem_opponent_death_from_special_attack */
          );
        }
        mountainGodHurt = true;
      } else if (fromSpecialAttack) {
        enemy.character.element.style.opacity = "0";
        const explosionImg = document.getElementById("explosion_img_big");
        launchAnimationAndDeclareItLaunched(
          explosionImg,
          0,
          "png",
          "assets/challenge/explosion",
          1,
          12,
          1,
          false,
          47 /* golem_opponent_death_from_special_attack */
        );
      } else {
        enemy.character.element.src = ASSETS_PATH_BASE + "/characters/enemies/orc/death/flash/1.png";
        setTimeout(
          () => {
            launchAnimation(enemy.character, 23 /* teleportation */, false);
          },
          200
        );
      }
    };
    launchExplosion();
    destroyEnemyAndLaunchNewOne(enemy);
  };
  var getMountainGodRealLeft = (enemy) => {
    const enemyContainer = enemy.character.element.parentElement;
    if (!enemyContainer) {
      console.log("sorry, we did not find the html container of your enemy");
      return;
    }
    return enemyContainer.getBoundingClientRect().left * 1.3;
  };
  var clearEnemy = (enemy) => {
    interruptAnimation(30 /* ghost_opponent_run */);
    interruptAnimation(31 /* ghost_opponent_attack */);
    destroyEnemy(enemy, false);
  };
  var destroyEnemy = (enemy, delay = true) => {
    if (ennemiesOnScreen.length === 1) {
      clearAndHideAnswerDataContainer();
    }
    ;
    heroInTheRedZone = false;
    const enemyDestructionAndRevivalCallback = () => {
      enemy.character.element.remove();
    };
    if (delay) {
      triggerOpponentsApparition();
      setTimeout(enemyDestructionAndRevivalCallback, enemyCurrentlyOnScreen === 0 /* RED_DWARF */ ? 700 : 1e3);
    } else {
      enemyDestructionAndRevivalCallback();
    }
    runningPointReached = false;
    ennemiesOnScreen.forEach((enemyOnScreen2, index) => {
      if (enemy === enemyOnScreen2) {
        ennemiesOnScreen.splice(index, 1);
      }
    });
  };
  var destroyEnemyAndLaunchNewOne = (enemy) => {
    destroyEnemy(enemy);
  };
  var currentForm = null;
  var updateFormElement = () => {
    if (!currentForm) {
      return;
    }
    const questionContainer = document.getElementsByClassName("extended_form_container_aaaa")[0];
    if ("formBlocks" in currentForm && Array.isArray(currentForm.formBlocks)) {
      if (currentFormIndex >= currentForm.formBlocks.length) {
        alert("You have answered all questions! Well done!");
        currentFormIndex = 0;
        extendedFormContainer.style.display = "none";
      }
      questionContainer.innerHTML = currentForm.formBlocks[currentFormIndex].question;
      if (currentForm.formBlocks[currentFormIndex].questionBlockType === 1 /* QCM */) {
        document.getElementById("formAnswerInput").style.display = "none";
        document.getElementById("qcm_answers_container").style.display = "flex";
      } else {
        document.getElementById("formAnswerInput").style.display = "flex";
        document.getElementById("qcm_answers_container").style.display = "none";
      }
    } else {
      questionContainer.innerHTML = "";
    }
  };
  var validateQuestion = (event) => {
    const questionContainer = document.getElementsByClassName("extended_form_container_aaaa")[0];
    const answerInput = document.getElementById("answer_input");
    if (!currentForm || !answerInput) {
      return;
    }
    const answer = answerInput.value.trim();
    if (answer === "") {
      questionContainer.innerHTML = "Please enter an answer!";
      return;
    }
    if ("formBlocks" in currentForm && typeof currentForm.questionIndex === "number" && Array.isArray(currentForm.formBlocks) && currentForm.formBlocks[currentFormIndex] && currentForm.formBlocks[currentFormIndex].answer === answer) {
      questionContainer.innerHTML = "Correct answer!";
      currentFormIndex++;
      updateRemainingFormQuestionsInfos();
    } else {
      alert("Wrong answer!");
      return;
    }
    answerInput.value = "";
    updateFormElement();
  };
  window.validateQuestion = validateQuestion;
  var checkForHerosDeath = () => {
    if (lifePoints.value === 0) {
      killHero();
    }
  };
  var killHero = () => {
    runAudio.volume = 0;
    heroIsAlive = false;
    launchDeathAnimation();
  };
  var enemyLaunchedAttack = false;
  var movementInteruptedForCinematicTransition = false;
  var detectCollision = () => {
    ennemiesOnScreen.forEach((enemyOnScreen2) => {
      const enemyContainer = enemyOnScreen2.character.element.parentElement;
      const enemyLeft = enemyCurrentlyOnScreen === 0 /* RED_DWARF */ ? getMountainGodRealLeft(enemyOnScreen2) : enemyContainer.getBoundingClientRect().left;
      if (getHeroLeft() > enemyContainer.getBoundingClientRect().left && !enemyLaunchedAttack) {
        enemyLaunchedAttack = true;
        if (enemyCurrentlyOnScreen === 0 /* RED_DWARF */) {
          if (enemyOnScreenAttackIndex < 2) {
            launchAnimation(enemyOnScreen2.character, enemyOnScreenAttackIndex === 0 ? 0 /* attack */ : 3 /* specialAttack */);
          }
        } else {
          launchAnimation(enemyOnScreen2.character, 0 /* attack */, false);
          setTimeout(
            () => {
              if (enemyOnScreen2.hurt) {
                return;
              }
              launchAnimation(enemyOnScreen2.character, 17 /* idle */);
            },
            1920
          );
        }
      }
      if (enemyCurrentlyOnScreen !== 0 /* RED_DWARF */ && !heroInTheRedZone) {
        heroInTheRedZone = true;
        updateEnemyViewPointDisplay();
        runningPointReached = true;
        launchAnimation(enemyOnScreen2.character, 8 /* run */);
      }
      if (getHeroLeft() > enemyLeft + enemyContainer.getBoundingClientRect().width * (enemyCurrentlyOnScreen === 1 /* GREEN_ORC */ ? 0.3 : 0) && enemyOnScreen2.collideable && enemyOnScreenAttackIndex < 2) {
        handleHeroAndEnemyContact(enemyOnScreen2);
      }
    });
    requestAnimationFrame(detectCollision);
  };
  var repositioningDone = false;
  var checkForScreenUpdateFromLeftToRight = (throttleNum) => {
    if (currentHeroDirection === 1 /* RIGHT_TO_LEFT */) {
      if (gameMode === 1 /* challenge */) {
        return;
      }
      MAP_SETS.forEach(
        (mapSet, index) => {
          const startIndex = store.getState().persistedMap.startIndex;
          const firstMapDomElement = mapSet.maps[0];
          if (firstMapDomElement.getBoundingClientRect().left > 0 && firstMapDomElement.getBoundingClientRect().left <= window.innerWidth * 0.05) {
            if (index === lastMapSetIndex && !store.getState().persistedMap.elementsCreationBlocked) {
              if (startIndex === 0) {
                interruptAnimation(7 /* hero_walk_left */);
                stopCameraMovingToLeft();
                return;
              }
            }
            mapSet.maps.unshift(
              index === lastMapSetIndex && !store.getState().persistedMap.elementsCreationBlocked ? createElementMapBlockStart(firstMapDomElement.offsetLeft - firstMapDomElement.offsetWidth, getMapBlockImage(), `${index}`) : createMapBlock(
                firstMapDomElement.offsetLeft - firstMapDomElement.offsetWidth,
                mapSet.imagePath,
                `${index}`
              )
            );
          }
          const lastMapDomElement = mapSet.maps[mapSet.maps.length - 1];
          if (lastMapDomElement && lastMapDomElement.getBoundingClientRect().left > window.innerWidth * 1.5) {
            if (index === lastMapSetIndex && !store.getState().persistedMap.elementsCreationBlocked) {
              store.dispatch(decreaseEndIndex());
            }
            lastMapDomElement.remove();
            mapSet.maps.pop();
          }
        }
      );
      requestAnimationFrame(() => checkForScreenUpdateFromLeftToRight(throttleNum));
    } else {
      MAP_SETS.forEach(
        (mapSet, index) => {
          const firstMapDomElement = mapSet.maps[0];
          if (firstMapDomElement.getBoundingClientRect().left < -window.innerWidth) {
            if (index === lastMapSetIndex && !store.getState().persistedMap.elementsCreationBlocked) {
              store.dispatch(removeElementFromElementsOnScreen(store.getState().persistedMap.startIndex));
              store.dispatch(increaseStartIndex());
            }
            firstMapDomElement.remove();
            mapSet.maps.shift();
          }
          const lastMapDomElement = mapSet.maps[mapSet.maps.length - 1];
          const endIndex = store.getState().persistedMap.endIndex;
          const elements = store.getState().persistedMap.elements;
          if (index === lastMapSetIndex && !store.getState().persistedMap.elementsCreationBlocked && lastMapDomElement && lastMapDomElement.getBoundingClientRect().left <= 0) {
            if (endIndex >= elements.length - 1) {
              interruptAnimation(6 /* hero_walk_right */);
              stopCameraMovingToRight();
              return;
            }
          }
          if (lastMapDomElement && lastMapDomElement.getBoundingClientRect().left + lastMapDomElement.getBoundingClientRect().width <= window.innerWidth) {
            if (index === lastMapSetIndex && !store.getState().persistedMap.elementsCreationBlocked) {
              if (endIndex >= elements.length - 1) {
                interruptAnimation(6 /* hero_walk_right */);
                stopCameraMovingToRight();
                return;
              }
              if (store.getState().unpersistedMapReducer.currentlyFinishingChallenge) {
                store.dispatch(setCurrentlyFinishingChallenge(false));
              }
            }
            ;
            if (index === lastMapSetIndex && !store.getState().persistedMap.elementsCreationBlocked) {
              mapSet.maps.push(createElementMapBlockEnd(lastMapDomElement.getBoundingClientRect().left + lastMapDomElement.getBoundingClientRect().width - 10, getMapBlockImage(), `${index}`));
            } else {
              mapSet.maps.push(createMapBlock(
                lastMapDomElement.offsetLeft + lastMapDomElement.offsetWidth - 10,
                mapSet.imagePath,
                `${index}`
              ));
            }
            if (currentCinematicMode !== 0 /* NONE */ && !repositioningDone) {
              repositioningDone = true;
              repositionMapBlocks();
            }
          }
        }
      );
      requestAnimationFrame(() => checkForScreenUpdateFromLeftToRight(throttleNum));
    }
  };
  var getMapBlockImage = () => {
    let newImagePath = `assets/challenge/maps/${currentWorld.name}/${currentWorld.mapLayers.length}.png`;
    return newImagePath;
  };
  var getCharacterAnimationAccordingToType = (character, animationType) => {
    for (let i = 0; i < character.animations.length; i++) {
      const characterAnimation = character.animations[i];
      if (characterAnimation.animationType !== animationType) {
        continue;
      }
      for (let animationBlockIndex = 0; animationBlockIndex < characterAnimation.animationsStatesBlocks.length; animationBlockIndex++) {
        const animationBlock = characterAnimation.animationsStatesBlocks[animationBlockIndex];
        for (let animationBlockStateIndex = 0; animationBlockStateIndex < animationBlock.states.length; animationBlockStateIndex++) {
          const animationStateBlock = animationBlock.states[animationBlockStateIndex];
          if (animationStateBlock === character.state) {
            return animationBlock.animation;
          }
        }
      }
    }
    return null;
  };
  var launchAnimation = (character, animationType, loop = true) => {
    const characterAnimation = getCharacterAnimationAccordingToType(character, animationType);
    if (!characterAnimation) {
      console.log("sorry, we could not find the path associated with the current character state");
      return;
    }
    launchAnimationAndDeclareItLaunched(
      character.element,
      0,
      "png",
      characterAnimation.sprite.path,
      1,
      characterAnimation.sprite.length,
      1,
      loop,
      characterAnimation.id
    );
  };
  var launchHeroWalkAnimation = (direction) => {
    if (!heroIsAlive) {
      return;
    }
    runAudio.volume = 0.7;
    launchAnimation(heroCharacter, direction === 7 /* hero_walk_left */ ? 13 /* walk_left */ : 9 /* run_right */);
  };
  var launchHeroRunAnimation = (direction = 0 /* LEFT_TO_RIGHT */) => {
    if (!heroIsAlive) {
      return;
    }
    runAudio.volume = 0.7;
    launchAnimation(heroCharacter, direction === 0 /* LEFT_TO_RIGHT */ ? transformed ? 7 /* transformed_run */ : 8 /* run */ : 13 /* walk_left */);
  };
  var AnimationType = /* @__PURE__ */ ((AnimationType2) => {
    AnimationType2[AnimationType2["attack"] = 0] = "attack";
    AnimationType2[AnimationType2["attack_2"] = 1] = "attack_2";
    AnimationType2[AnimationType2["attack_3"] = 2] = "attack_3";
    AnimationType2[AnimationType2["specialAttack"] = 3] = "specialAttack";
    AnimationType2[AnimationType2["specialAttack2"] = 4] = "specialAttack2";
    AnimationType2[AnimationType2["transformed_attack"] = 5] = "transformed_attack";
    AnimationType2[AnimationType2["transformed_hurt"] = 6] = "transformed_hurt";
    AnimationType2[AnimationType2["transformed_run"] = 7] = "transformed_run";
    AnimationType2[AnimationType2["run"] = 8] = "run";
    AnimationType2[AnimationType2["run_right"] = 9] = "run_right";
    AnimationType2[AnimationType2["run_left"] = 10] = "run_left";
    AnimationType2[AnimationType2["walk"] = 11] = "walk";
    AnimationType2[AnimationType2["walk_right"] = 12] = "walk_right";
    AnimationType2[AnimationType2["walk_left"] = 13] = "walk_left";
    AnimationType2[AnimationType2["hurt"] = 14] = "hurt";
    AnimationType2[AnimationType2["death"] = 15] = "death";
    AnimationType2[AnimationType2["death_from_special_attack"] = 16] = "death_from_special_attack";
    AnimationType2[AnimationType2["idle"] = 17] = "idle";
    AnimationType2[AnimationType2["secondIdle"] = 18] = "secondIdle";
    AnimationType2[AnimationType2["movement"] = 19] = "movement";
    AnimationType2[AnimationType2["open_course"] = 20] = "open_course";
    AnimationType2[AnimationType2["transformation"] = 21] = "transformation";
    AnimationType2[AnimationType2["transformation2"] = 22] = "transformation2";
    AnimationType2[AnimationType2["teleportation"] = 23] = "teleportation";
    AnimationType2[AnimationType2["taunt"] = 24] = "taunt";
    AnimationType2[AnimationType2["open_gate"] = 25] = "open_gate";
    return AnimationType2;
  })(AnimationType || {});
  var DefaultCharacter = class {
    constructor(element, state, animations) {
      this.element = element;
      this.state = state;
      this.animations = animations;
    }
  };
  var LearningGodCharacterStates = /* @__PURE__ */ ((LearningGodCharacterStates2) => {
    LearningGodCharacterStates2[LearningGodCharacterStates2["idle"] = 0] = "idle";
    LearningGodCharacterStates2[LearningGodCharacterStates2["walk"] = 1] = "walk";
    return LearningGodCharacterStates2;
  })(LearningGodCharacterStates || {});
  var ALL_HERO_STATES = [0 /* idle */, 2 /* attacking */, 3 /* dead */, 1 /* running */];
  var ALL_TRANSFORMED_HERO_STATES = [4 /* transformed_idle */, 6 /* transformed_attacking */, 5 /* transformed_running */, 7 /* transformed_dead */];
  var ALL_RED_HAMMER_ENEMY_STATES = [0 /* idle */, 1 /* running */, 2 /* attacking */, 3 /* dead */];
  var ALL_ORC_ENEMY_STATES = [0 /* idle */, 1 /* running */, 2 /* attacking */, 3 /* dead */];
  var ALL_DWARF_ENEMY_STATES = [0 /* idle */, 1 /* running */, 2 /* attacking */, 3 /* dead */];
  var ALL_GOLEM_ENEMY_STATES = [0 /* idle */, 1 /* running */, 2 /* attacking */, 3 /* dead */];
  var ALL_KING_ENEMY_STATES = [0 /* idle */, 1 /* running */, 2 /* attacking */, 3 /* dead */];
  var ALL_WITCH_ENEMY_STATES = [0 /* idle */, 1 /* running */, 2 /* attacking */, 3 /* dead */];
  var ALL_DEFAULT_STATES = [0 /* default */];
  var learningGodAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 15 /* learning_god_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/learningGod/idle",
              length: 1
            }
          }
        }
      ]
    },
    {
      animationType: 13 /* walk_left */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 14 /* learning_god_walk_left */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/learningGod/walk",
              length: 1
            }
          }
        }
      ]
    },
    {
      animationType: 20 /* open_course */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 16 /* learning_god_open_course */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/learningGod/open_course",
              length: 1
            }
          }
        }
      ]
    }
  ];
  var runningPointReached = false;
  var mountainPillarAnimations = [
    {
      animationType: 21 /* transformation */,
      animationsStatesBlocks: [
        {
          states: ALL_DEFAULT_STATES,
          animation: {
            id: 90 /* mountain_pillar_activated */,
            sprite: {
              path: ASSETS_PATH_BASE + "/items/god_obelisk",
              length: 14
            }
          }
        }
      ]
    }
  ];
  var maleOrcAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_DEFAULT_STATES,
          animation: {
            id: 24 /* male_orc_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/orc/male",
              length: 7
            }
          }
        }
      ]
    }
  ];
  var femaleOrcAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_DEFAULT_STATES,
          animation: {
            id: 25 /* female_orc_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/orc/female",
              length: 6
            }
          }
        }
      ]
    }
  ];
  var heroAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_TRANSFORMED_HERO_STATES,
          animation: {
            id: 83 /* hero_transformation_pre_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/transformed_hero/pre_run",
              length: 8
            }
          }
        },
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 10 /* hero_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/idle",
              length: 7
            }
          }
        }
      ]
    },
    {
      animationType: 0 /* attack */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 0 /* hero_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/attack",
              length: 4
            }
          }
        }
      ]
    },
    {
      animationType: 1 /* attack_2 */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 0 /* hero_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/attack_2",
              length: 4
            }
          }
        }
      ]
    },
    {
      animationType: 2 /* attack_3 */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 0 /* hero_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/attack_3",
              length: 4
            }
          }
        }
      ]
    },
    {
      animationType: 5 /* transformed_attack */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 86 /* hero_transformation_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/transformed_hero/attack",
              length: 6
            }
          }
        }
      ]
    },
    {
      animationType: 3 /* specialAttack */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 12 /* hero_special_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/flames",
              length: 14
            }
          }
        }
      ]
    },
    {
      animationType: 12 /* walk_right */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 6 /* hero_walk_right */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/walk",
              length: 6
            }
          }
        }
      ]
    },
    {
      animationType: 8 /* run */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 3 /* hero_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/run",
              length: 8
            }
          }
        },
        {
          states: ALL_TRANSFORMED_HERO_STATES,
          animation: {
            id: 84 /* hero_transformation_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/transformed_hero/run",
              length: 9
            }
          }
        }
      ]
    },
    {
      animationType: 7 /* transformed_run */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 84 /* hero_transformation_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/transformed_hero/run",
              length: 9
            }
          }
        }
      ]
    },
    {
      animationType: 13 /* walk_left */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 7 /* hero_walk_left */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/walk_left",
              length: 6
            }
          }
        },
        {
          states: ALL_TRANSFORMED_HERO_STATES,
          animation: {
            id: 84 /* hero_transformation_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/transformed_hero/run",
              length: 9
            }
          }
        }
      ]
    },
    {
      animationType: 10 /* run_left */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 5 /* hero_run_left */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/walk_left",
              length: 6
            }
          }
        },
        {
          states: ALL_TRANSFORMED_HERO_STATES,
          animation: {
            id: 84 /* hero_transformation_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/transformed_hero/run",
              length: 9
            }
          }
        }
      ]
    },
    {
      animationType: 18 /* secondIdle */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 11 /* hero_second_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/second_idle",
              length: 6
            }
          }
        }
      ]
    },
    {
      animationType: 15 /* death */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 9 /* hero_death */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/back_up",
              length: 4
            }
          }
        }
      ]
    },
    {
      animationType: 23 /* teleportation */,
      animationsStatesBlocks: [
        {
          states: ALL_HERO_STATES,
          animation: {
            id: 13 /* hero_teleportation */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/hero/teleportation",
              length: 12
            }
          }
        }
      ]
    }
  ];
  var pnj1Animations = [
    {
      animationType: 21 /* transformation */,
      animationsStatesBlocks: [
        {
          states: ALL_DEFAULT_STATES,
          animation: {
            id: 51 /* pnj1_transformation */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/golem2/1",
              length: 14
            }
          }
        }
      ]
    },
    {
      animationType: 22 /* transformation2 */,
      animationsStatesBlocks: [
        {
          states: ALL_DEFAULT_STATES,
          animation: {
            id: 52 /* pnj1_transformation2 */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/golem2/2",
              length: 12
            }
          }
        }
      ]
    }
  ];
  var pnj2Animations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_DEFAULT_STATES,
          animation: {
            id: 53 /* pnj2_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/guardian",
              length: 16
            }
          }
        }
      ]
    }
  ];
  var redDwarfAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_RED_HAMMER_ENEMY_STATES,
          animation: {
            id: 34 /* hammer_opponent_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/idle",
              length: 6
            }
          }
        }
      ]
    },
    {
      animationType: 0 /* attack */,
      animationsStatesBlocks: [
        {
          states: ALL_RED_HAMMER_ENEMY_STATES,
          animation: {
            id: 36 /* hammer_opponent_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/attack/1",
              length: 4
            }
          }
        }
      ]
    },
    {
      animationType: 3 /* specialAttack */,
      animationsStatesBlocks: [
        {
          states: ALL_RED_HAMMER_ENEMY_STATES,
          animation: {
            id: 37 /* hammer_opponent_special_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/attack/2",
              length: 5
            }
          }
        }
      ]
    },
    {
      animationType: 4 /* specialAttack2 */,
      animationsStatesBlocks: [
        {
          states: ALL_RED_HAMMER_ENEMY_STATES,
          animation: {
            id: 37 /* hammer_opponent_special_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/hard/attack/jump/new",
              length: 20
            }
          }
        }
      ]
    },
    {
      animationType: 15 /* death */,
      animationsStatesBlocks: [
        {
          states: ALL_RED_HAMMER_ENEMY_STATES,
          animation: {
            id: 39 /* hammer_opponent_death */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/death",
              length: 4
            }
          }
        }
      ]
    },
    {
      animationType: 16 /* death_from_special_attack */,
      animationsStatesBlocks: [
        {
          states: ALL_WITCH_ENEMY_STATES,
          animation: {
            id: 40 /* hammer_opponent_death_from_special_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/explosion",
              length: 12
            }
          }
        }
      ]
    },
    {
      animationType: 24 /* taunt */,
      animationsStatesBlocks: [
        {
          states: ALL_WITCH_ENEMY_STATES,
          animation: {
            id: 42 /* hammer_opponent_taunt */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/idle",
              length: 6
            }
          }
        }
      ]
    },
    {
      animationType: 19 /* movement */,
      animationsStatesBlocks: [
        {
          states: ALL_RED_HAMMER_ENEMY_STATES,
          animation: {
            id: 41 /* hammer_opponent_move */,
            sprite: {
              path: "",
              length: 0
            }
          }
        }
      ]
    },
    {
      animationType: 8 /* run */,
      animationsStatesBlocks: [
        {
          states: ALL_RED_HAMMER_ENEMY_STATES,
          animation: {
            id: 35 /* hammer_opponent_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/run",
              length: 10
            }
          }
        }
      ]
    },
    {
      animationType: 23 /* teleportation */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 20 /* mountain_god_teleportation */,
            sprite: {
              path: "assets/challenge/items/teleportation_lightning",
              length: 9
            }
          }
        }
      ]
    }
  ];
  var orcAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_ORC_ENEMY_STATES,
          animation: {
            id: 65 /* orc_opponent_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/orc/idle",
              length: 42
            }
          }
        }
      ]
    },
    {
      animationType: 0 /* attack */,
      animationsStatesBlocks: [
        {
          states: ALL_ORC_ENEMY_STATES,
          animation: {
            id: 67 /* orc_opponent_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/orc/attack",
              length: 50
            }
          }
        }
      ]
    },
    {
      animationType: 15 /* death */,
      animationsStatesBlocks: [
        {
          states: ALL_ORC_ENEMY_STATES,
          animation: {
            id: 68 /* orc_opponent_death */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/orc/death",
              length: 36
            }
          }
        }
      ]
    },
    {
      animationType: 19 /* movement */,
      animationsStatesBlocks: [
        {
          states: ALL_ORC_ENEMY_STATES,
          animation: {
            id: 69 /* orc_opponent_move */,
            sprite: {
              path: "",
              length: 0
            }
          }
        }
      ]
    }
  ];
  var dwarfAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_DWARF_ENEMY_STATES,
          animation: {
            id: 70 /* dwarf_opponent_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/idle",
              length: 57
            }
          }
        }
      ]
    },
    {
      animationType: 0 /* attack */,
      animationsStatesBlocks: [
        {
          states: ALL_DWARF_ENEMY_STATES,
          animation: {
            id: 72 /* dwarf_opponent_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/attack",
              length: 38
            }
          }
        }
      ]
    },
    {
      animationType: 15 /* death */,
      animationsStatesBlocks: [
        {
          states: ALL_DWARF_ENEMY_STATES,
          animation: {
            id: 73 /* dwarf_opponent_death */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/dwarf/death",
              length: 38
            }
          }
        }
      ]
    },
    {
      animationType: 19 /* movement */,
      animationsStatesBlocks: [
        {
          states: ALL_DWARF_ENEMY_STATES,
          animation: {
            id: 74 /* dwarf_opponent_move */,
            sprite: {
              path: "",
              length: 0
            }
          }
        }
      ]
    }
  ];
  var witchAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_WITCH_ENEMY_STATES,
          animation: {
            id: 59 /* witch_opponent_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/witch/idle",
              length: 7
            }
          }
        }
      ]
    },
    {
      animationType: 0 /* attack */,
      animationsStatesBlocks: [
        {
          states: ALL_WITCH_ENEMY_STATES,
          animation: {
            id: 61 /* witch_opponent_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/witch/attack",
              length: 18
            }
          }
        }
      ]
    },
    {
      animationType: 15 /* death */,
      animationsStatesBlocks: [
        {
          states: ALL_WITCH_ENEMY_STATES,
          animation: {
            id: 62 /* witch_opponent_death */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/witch/death",
              length: 12
            }
          }
        }
      ]
    },
    {
      animationType: 16 /* death_from_special_attack */,
      animationsStatesBlocks: [
        {
          states: ALL_WITCH_ENEMY_STATES,
          animation: {
            id: 63 /* witch_opponent_death_from_special_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/explosion",
              length: 12
            }
          }
        }
      ]
    },
    {
      animationType: 19 /* movement */,
      animationsStatesBlocks: [
        {
          states: ALL_WITCH_ENEMY_STATES,
          animation: {
            id: 61 /* witch_opponent_attack */,
            sprite: {
              path: "",
              length: 0
            }
          }
        }
      ]
    }
  ];
  var mountainGodAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 22 /* mountain_god_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/mountain_god/idle",
              length: 10
            }
          }
        }
      ]
    },
    {
      animationType: 0 /* attack */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 17 /* mountain_god_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/mountain_god/attack",
              length: 7
            }
          }
        }
      ]
    },
    {
      animationType: 15 /* death */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 18 /* mountain_god_hurt */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/mountain_god/hurt",
              length: 5
            }
          }
        }
      ]
    },
    {
      animationType: 16 /* death_from_special_attack */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 19 /* mountain_god_hurt_from_special_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/explosion",
              length: 12
            }
          }
        }
      ]
    },
    {
      animationType: 19 /* movement */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 23 /* mountain_god_move */,
            sprite: {
              path: "",
              length: 0
            }
          }
        }
      ]
    },
    {
      animationType: 8 /* run */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 21 /* mountain_god_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/mountain_god/run",
              length: 16
            }
          }
        }
      ]
    },
    {
      animationType: 16 /* death_from_special_attack */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 19 /* mountain_god_hurt_from_special_attack */,
            sprite: {
              path: "assets/challenge/items/teleportation_lightning",
              length: 12
            }
          }
        }
      ]
    },
    {
      animationType: 23 /* teleportation */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 20 /* mountain_god_teleportation */,
            sprite: {
              path: "assets/challenge/items/teleportation_lightning",
              length: 9
            }
          }
        }
      ]
    }
  ];
  var pikeManAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_DEFAULT_STATES,
          animation: {
            id: 49 /* golem_master_transformation */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/pike_man/idle",
              length: 9
            }
          }
        }
      ]
    },
    {
      animationType: 25 /* open_gate */,
      animationsStatesBlocks: [
        {
          states: ALL_DEFAULT_STATES,
          animation: {
            id: 76 /* pike_man_open_gate */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/orc/attack",
              length: 5
            }
          }
        }
      ]
    }
  ];
  var golemMasterAnimations = [
    {
      animationType: 21 /* transformation */,
      animationsStatesBlocks: [
        {
          states: ALL_GOLEM_ENEMY_STATES,
          animation: {
            id: 49 /* golem_master_transformation */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/master/transformation",
              length: 45
            }
          }
        }
      ]
    },
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_GOLEM_ENEMY_STATES,
          animation: {
            id: 43 /* golem_opponent_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/neutral/master/idle",
              length: 8
            }
          }
        }
      ]
    }
  ];
  var greenOrcAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_GOLEM_ENEMY_STATES,
          animation: {
            id: 43 /* golem_opponent_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/orc/idle",
              length: 7
            }
          }
        }
      ]
    },
    {
      animationType: 0 /* attack */,
      animationsStatesBlocks: [
        {
          states: ALL_GOLEM_ENEMY_STATES,
          animation: {
            id: 45 /* golem_opponent_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/orc/attack",
              length: 5
            }
          }
        }
      ]
    },
    {
      animationType: 15 /* death */,
      animationsStatesBlocks: [
        {
          states: ALL_GOLEM_ENEMY_STATES,
          animation: {
            id: 46 /* golem_opponent_death */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/orc/death",
              length: 5
            }
          }
        }
      ]
    },
    {
      animationType: 16 /* death_from_special_attack */,
      animationsStatesBlocks: [
        {
          states: ALL_WITCH_ENEMY_STATES,
          animation: {
            id: 47 /* golem_opponent_death_from_special_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/explosion",
              length: 12
            }
          }
        }
      ]
    },
    {
      animationType: 19 /* movement */,
      animationsStatesBlocks: [
        {
          states: ALL_GOLEM_ENEMY_STATES,
          animation: {
            id: 48 /* golem_opponent_move */,
            sprite: {
              path: "",
              length: 0
            }
          }
        }
      ]
    },
    {
      animationType: 8 /* run */,
      animationsStatesBlocks: [
        {
          states: ALL_GOLEM_ENEMY_STATES,
          animation: {
            id: 44 /* golem_opponent_run */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/orc/run",
              length: 8
            }
          }
        }
      ]
    },
    {
      animationType: 23 /* teleportation */,
      animationsStatesBlocks: [
        {
          states: [0 /* default */],
          animation: {
            id: 20 /* mountain_god_teleportation */,
            sprite: {
              path: "assets/challenge/items/teleportation_lightning",
              length: 9
            }
          }
        }
      ]
    }
  ];
  var kingAnimations = [
    {
      animationType: 17 /* idle */,
      animationsStatesBlocks: [
        {
          states: ALL_KING_ENEMY_STATES,
          animation: {
            id: 54 /* king_opponent_idle */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/king/idle",
              length: 18
            }
          }
        }
      ]
    },
    {
      animationType: 0 /* attack */,
      animationsStatesBlocks: [
        {
          states: ALL_KING_ENEMY_STATES,
          animation: {
            id: 56 /* king_opponent_attack */,
            sprite: {
              path: ASSETS_PATH_BASE + "/characters/enemies/king/attack",
              length: 58
            }
          }
        }
      ]
    },
    {
      animationType: 15 /* death */,
      animationsStatesBlocks: [
        {
          states: ALL_KING_ENEMY_STATES,
          animation: {
            id: 57 /* king_opponent_death */,
            sprite: {
              path: ASSETS_PATH_BASE + "/explosion",
              length: 11
            }
          }
        }
      ]
    },
    {
      animationType: 19 /* movement */,
      animationsStatesBlocks: [
        {
          states: ALL_KING_ENEMY_STATES,
          animation: {
            id: 58 /* king_opponent_move */,
            sprite: {
              path: "",
              length: 0
            }
          }
        }
      ]
    }
  ];
  var heroCharacter = new DefaultCharacter(heroImage, 0 /* idle */, heroAnimations);
  var maleOrcCharacter = new DefaultCharacter(heroImage, 0 /* default */, maleOrcAnimations);
  var femaleOrcCharacter = new DefaultCharacter(heroImage, 0 /* default */, femaleOrcAnimations);
  var resetViewPoint = () => {
    enemyViewPoint.style.left = "70vw";
    enemyViewPoint.style.display = "flex";
    updateEnemyViewPointDisplay();
  };
  var createChallenge = () => {
    createPikeCharacterAndPrepareAnimations();
  };
  var lastGolemVal = 0;
  var MINIFIED_FORM_PREFIX = "minified_form_";
  var FORM_CONTAINER_PREFIX = "form_container";
  var createFormElement = (formElement) => {
    const formBackgroundContainer = document.createElement("div");
    formBackgroundContainer.style.position = "absolute";
    formBackgroundContainer.style.left = "35vw";
    formBackgroundContainer.style.top = "30vh";
    formBackgroundContainer.style.width = "30vw";
    formBackgroundContainer.style.height = "50vh";
    formBackgroundContainer.style.zIndex = "10";
    formBackgroundContainer.style.borderRadius = "15px";
    formBackgroundContainer.style.display = "flex";
    formBackgroundContainer.style.justifyContent = "space-between";
    formBackgroundContainer.style.alignItems = "center";
    formBackgroundContainer.style.flexDirection = "column";
    const formContainer = document.createElement("div");
    formContainer.id = `${FORM_CONTAINER_PREFIX}${formElement.id}`;
    formContainer.style.position = "relative";
    formContainer.style.width = "70%";
    formContainer.style.height = "45%";
    formContainer.style.background = "grey";
    formContainer.style.borderRadius = "15px";
    formContainer.style.position = "absolute";
    formContainer.style.top = "0";
    formContainer.style.zIndex = "1000";
    const minifiedFormContentContainer = document.createElement("div");
    minifiedFormContentContainer.style.height = "100%";
    minifiedFormContentContainer.style.width = "100%";
    minifiedFormContentContainer.id = `${MINIFIED_FORM_PREFIX}${formElement.id}`;
    formContainer.append(minifiedFormContentContainer);
    const validatedPoint = document.createElement("div");
    validatedPoint.style.position = "absolute";
    validatedPoint.style.background = "#007480";
    validatedPoint.style.borderRadius = "50%";
    validatedPoint.style.height = "5%";
    validatedPoint.style.aspectRatio = "1/1";
    validatedPoint.style.top = "10px";
    validatedPoint.style.right = "10px";
    const extendButton = document.createElement("button");
    extendButton.style.cursor = "pointer";
    extendButton.style.bottom = "10%";
    extendButton.style.right = "25%";
    extendButton.style.position = "absolute";
    extendButton.style.width = "50%";
    extendButton.style.height = "20%";
    extendButton.style.borderRadius = "10px";
    extendButton.style.border = "none";
    extendButton.style.display = "flex";
    extendButton.style.justifyContent = "center";
    extendButton.style.alignItems = "center";
    extendButton.style.background = "#726e6e";
    extendButton.innerHTML = "Extend";
    extendButton.onclick = (event) => extendForm(formElement.id);
    minifiedFormContentContainer.append(validatedPoint);
    minifiedFormContentContainer.append(extendButton);
    formBackgroundContainer.append(formContainer);
    currentForm = formElement;
    updateFormElement();
    const golemContainer = document.createElement("div");
    golemContainer.style.height = "50%";
    golemContainer.style.position = "absolute";
    golemContainer.style.bottom = "0";
    const golemImg = document.createElement("img");
    golemImg.style.height = lastGolemVal === 0 ? "100%" : "80%";
    golemImg.style.width = "auto";
    golemImg.src = `assets/challenge/characters/neutral/golem2/1/1.png`;
    golemContainer.append(golemImg);
    if (formElement.id === 0 /* golem1 */.toString()) {
      const pnjCharacter = new DefaultCharacter(golemImg, 0 /* default */, pnj1Animations);
      setTimeout(
        () => {
          launchAnimation(pnjCharacter, 21 /* transformation */, false);
        },
        1e4
      );
    } else {
      const pnjCharacter = new DefaultCharacter(golemImg, 0 /* default */, pnj2Animations);
      launchAnimation(pnjCharacter, 17 /* idle */);
    }
    formBackgroundContainer.append(golemContainer);
    lastGolemVal = lastGolemVal === 0 ? 1 : 0;
    updateRemainingFormQuestionsInfos();
    return formBackgroundContainer;
  };
  var createGreenOrcCharacter = () => {
    enemyCurrentlyOnScreen = 1 /* GREEN_ORC */;
    const newOpponentContainer = document.createElement("div");
    newOpponentContainer.classList.add("hard_enemy_container");
    newOpponentContainer.classList.add("green_orc_container");
    const newEnnemyImg = document.createElement("img");
    newEnnemyImg.src = ASSETS_PATH_BASE + "/characters/enemies/orc/idle/1.png";
    newOpponentContainer.append(newEnnemyImg);
    document.getElementsByTagName("body")[0].append(newOpponentContainer);
    resetViewPoint();
    return new DefaultCharacter(newEnnemyImg, 0 /* idle */, greenOrcAnimations);
  };
  var golemLaunched = false;
  var createPikeManCharacter = (pikeImage) => {
    enemyCurrentlyOnScreen = 1 /* GREEN_ORC */;
    const masterCharacter = new DefaultCharacter(pikeImage, 0 /* default */, pikeManAnimations);
    launchAnimation(masterCharacter, 25 /* open_gate */, false);
    launchChallenge("677e814577322467895fd17e");
    gateOpened = true;
  };
  var createMasterCharacter = (masterImage) => {
    const masterCharacter = new DefaultCharacter(masterImage, 0 /* idle */, golemMasterAnimations);
    const animateMaster = () => {
      launchAnimation(masterCharacter, 21 /* transformation */, false);
      const transformationAudio = document.getElementById("transformation_audio");
      transformationAudio.play();
      setTimeout(
        () => {
          launchAnimation(masterCharacter, 17 /* idle */);
          const talnurAudio = document.getElementById("talnur_audio");
          talnurAudio.play();
          setTimeout(
            () => {
              killHero();
              setTimeout(
                () => {
                  const talnurMusic = document.getElementById("talnur_music");
                  talnurMusic.pause();
                  quitCinematic();
                },
                5e3
              );
            },
            19e3
          );
        },
        5400
      );
    };
    const launchMasterPositionCheck = () => {
      if (golemLaunched) {
        return;
      }
      if (masterImage.parentElement.getBoundingClientRect().left - getHeroLeft() < window.innerWidth * 0.01) {
        setTimeout(animateMaster, 4e3);
        golemLaunched = true;
      }
      requestAnimationFrame(launchMasterPositionCheck);
    };
    launchMasterPositionCheck();
  };
  var interuptMovementForCinematicTransition = () => {
    movementInteruptedForCinematicTransition = true;
    setTimeout(
      () => {
        movementInteruptedForCinematicTransition = false;
      },
      100
    );
    stopHeroMove(currentHeroDirection);
  };
  var specifyAndLaunchCinematic = (cinematicMode) => {
    currentCinematicMode = cinematicMode;
    interuptMovementForCinematicTransition();
    launchCinematic();
  };
  var createMasterCharacterElementAndPrepareAnimations = () => {
    specifyAndLaunchCinematic(1 /* FIRST */);
    const talnurMusic = document.getElementById("talnur_music");
    talnurMusic.play();
    const masterElement = document.createElement("div");
    masterElement.classList.add("golem_master_container");
    const masterImg = document.createElement("img");
    masterImg.src = ASSETS_PATH_BASE + "/characters/neutral/master/transformation/1.png";
    masterElement.append(masterImg);
    createMasterCharacter(masterImg);
    return masterElement;
  };
  var moveBackground = (direction) => {
    if (ANIMATION_RUNNING_VALUES[direction === 0 /* LEFT_TO_RIGHT */ ? 79 /* camera_left_to_right */ : 80 /* camera_right_to_left */] === 0) {
      startCamera(direction);
      for (let i = 0; i <= lastMapSetIndex; i++) {
        moveCamera(direction, Date.now(), i);
      }
    }
  };
  var launchHeroWalk = (direction = 0 /* LEFT_TO_RIGHT */) => {
    moveBackground(direction);
    launchHeroWalkAnimation(7 /* hero_walk_left */);
    if (gameMode === 0 /* discovery */) {
      stepsInSwow.play();
    }
  };
  var launchHeroRun = (direction = 0 /* LEFT_TO_RIGHT */) => {
    interuptIdleTimer();
    moveBackground(direction);
    launchHeroRunAnimation(direction);
  };
  var superSpeedOn = false;
  var launchHeroWalk2 = (direction) => {
    moveHero(0 /* WALK */, direction);
    moveBackground(direction);
    stepsInSwow.play();
  };
  var stopHeroMove = (direction = 0 /* LEFT_TO_RIGHT */) => {
    heroMoving = false;
    stepsInSwow.pause();
    interruptAnimation(3 /* hero_run */);
    if (direction === 0 /* LEFT_TO_RIGHT */) {
      interruptAnimation(6 /* hero_walk_right */);
      stopCameraMovingToRight();
    } else {
      interruptAnimation(7 /* hero_walk_left */);
      stopCameraMovingToLeft();
    }
  };
  var moveHero = (type, direction) => {
    launchAnimation(heroCharacter, 12 /* walk_right */);
  };
  var executeSuperSpeedToggle = () => {
    superSpeedOn = !superSpeedOn;
    setTimeout(
      () => superSpeedOn = false,
      300
    );
  };
  document.addEventListener("keyup", (event) => {
    if (event.key === "a") {
      launchCinematic();
    }
    if (event.key === "Shift") {
      heroRunning = false;
      if (heroMoving) {
        launchAnimation(heroCharacter, currentHeroDirection === 0 /* LEFT_TO_RIGHT */ ? 12 /* walk_right */ : 13 /* walk_left */);
      }
    }
    if (event.key === "d" && gameMode === 0 /* discovery */) {
      stopHeroMove(0 /* LEFT_TO_RIGHT */);
    }
    if (event.key === "d" && gameMode === 1 /* challenge */) {
      stopRun(true);
    }
    if (event.key === "q") {
      stopHeroMove(1 /* RIGHT_TO_LEFT */);
    }
  });
  var findMapElement = (elementId) => {
    return document.getElementById(`${elementId}`);
  };
  var hideChallengeDisplay = () => {
    lightningImg.style.opacity = "0";
    answerDataContainer.style.opacity = "0";
    scoreContainer.style.opacity = "0";
    topScoreContainer.style.opacity = "0";
  };
  var launchChallenge = (challengeId) => {
    store.dispatch(setElementsCreationBlocked(true));
    store.getState().persistedMap.elementsOnScreen.forEach(
      (element) => {
        if (element.id !== challengeId) {
          const mapElement = findMapElement(element.id);
          if (!mapElement) {
            return;
          }
          mapElement.remove();
          store.dispatch(removeElementFromElementsOnScreen(parseInt(element.id)));
        }
      }
    );
    setupChallengeDisplay();
    breathAudio.play();
    gameMode = 1 /* challenge */;
  };
  var setupChallengeDisplay = () => {
    lightningImg.style.opacity = "1";
    answerDataContainer.style.opacity = "1";
    scoreContainer.style.opacity = "1";
    topScoreContainer.style.opacity = "1";
  };
  var launchHero = () => {
    if (movementInteruptedForCinematicTransition) {
      return;
    }
    heroMoving = true;
    if (gameMode === 0 /* discovery */) {
      currentHeroDirection = 0 /* LEFT_TO_RIGHT */;
      launchHeroWalk2(0 /* LEFT_TO_RIGHT */);
      return;
    }
    if (!gameLaunched) {
      launchGame();
    } else if (ANIMATION_RUNNING_VALUES[3 /* hero_run */] === 0) {
      resumeRun();
    }
  };
  var launchHeroMovement = (event) => {
    launchHero();
  };
  window.launchHeroMovement = launchHeroMovement;
  document.addEventListener("keydown", (event) => {
    if (event.key === "Shift") {
      heroRunning = true;
      if (heroMoving) {
        launchAnimation(heroCharacter, currentHeroDirection === 0 /* LEFT_TO_RIGHT */ ? 12 /* walk_right */ : 13 /* walk_left */);
      }
    }
    if (event.key === "b") {
    }
    if (event.key === "p") {
      checkForScreenUpdateFromLeftToRight(0);
    }
    if (event.key === "r") {
      window.location.replace(window.location.href);
    }
    if (event.key === "d") {
      launchHero();
    }
    if (event.key === "u") {
      if (bonusSpeedIncreaseIndex >= 2) {
        bonusSpeedIncreaseIndex = 1;
        bonusSpeed /= 2;
      } else {
        bonusSpeedIncreaseIndex++;
        bonusSpeed *= 2;
      }
    }
    if (event.key === "f") {
      store.dispatch(setElementsCreationBlocked(false));
    }
    if (event.key === "q") {
      if (gameMode === 1 /* challenge */) {
      }
      heroMoving = true;
      gameLaunched = true;
      currentHeroDirection = 1 /* RIGHT_TO_LEFT */;
      launchHeroWalk(1 /* RIGHT_TO_LEFT */);
    }
    if (!gameLaunched || preTransformed || heroHurt) {
      return;
    }
    if (event.key === " ") {
      executeSuperSpeedToggle();
      nextEnemyDistanceFromTheRightOfTheScreenInPixels -= 1e3;
    }
    if (event.key === "p") {
      window.location.href = `http://localhost:3001/challenge?challengeIndex=${(challengeIndex ? challengeIndex >= 29 ? 0 : challengeIndex : 0) + 1}`;
    }
    if (event.key === "m") {
      launchAttack();
    }
    if (event.key === "y") {
      launchTransformation();
    }
    if (event.key === "t") {
      firstRedGolemCanAppear = true;
    }
    if (event.key === "s" && hardMode) {
      if (runStopped) {
        return;
      }
      ;
      stopRun(true);
    }
    if (event.key === "z") {
      executeSuperSpeedToggle();
    }
  });
  var clearGameTimeouts = () => {
    GAME_TIMEOUTS[0 /* HERO */].forEach((timeout) => {
      clearTimeout(timeout);
    });
    GAME_TIMEOUTS[0 /* HERO */] = [];
    GAME_TIMEOUTS[1 /* ENEMY */].forEach((timeout) => clearTimeout(timeout));
    GAME_TIMEOUTS[1 /* ENEMY */] = [];
  };
  var stopSuperSpeed = () => {
    superSpeedOn = false;
  };
  var stopRun = (definitiveStop = false) => {
    const currentTime = Date.now();
    if (lastStopInMs && currentTime - lastStopInMs < 1e3) {
      return;
    }
    runStopped = true;
    launchAnimation(heroCharacter, 17 /* idle */, false);
    if (!definitiveStop) {
      launchIdleTimeout();
    }
    runAudio.pause();
    lastStopInMs = currentTime;
    stopSuperSpeed();
    interruptAnimation(79 /* camera_left_to_right */);
    interruptAnimation(80 /* camera_right_to_left */);
    heroImage.src = ASSETS_PATH_BASE + "/characters/hero/idle/1.png";
    addAnimationCallbackToQueue(26 /* stop */, launchIdleLoop);
  };
  var addAnimationCallbackToQueue = (animation, callBack) => {
    const appElementId = getAppIdByAnimationId(animation);
    if (!appElementId) {
      return;
    }
    APP_ELEMENTS_ANIMATION_QUEUE[appElementId].request_queue.unshift(
      new AnimationRequest(animation, callBack)
    );
  };
  var interruptAnimation = (animation) => {
    ANIMATION_RUNNING_VALUES[animation] = 0;
    const appElementId = getAppIdByAnimationId(animation);
    if (!appElementId) {
      return;
    }
    APP_ELEMENTS_ANIMATION_QUEUE[appElementId].current_animation = null;
  };
  var stopAndResetIdleTimer = () => {
    idleTimeoutContainer.style.display = "none";
    idleTimerValue = 5;
  };
  var resumeRun = () => {
    runStopped = false;
    stopAndResetIdleTimer();
    runAudio.play();
    launchHeroRun();
  };
  var checkForOpponentsClearance = () => {
    ennemiesOnScreen.forEach((enemyOnScreen2) => {
      const enemyRight = getEnemyRight(enemyOnScreen2.character.element.parentElement);
      if (enemyRight / 2 < 0 - window.innerWidth * 0.05) {
        clearEnemy(enemyOnScreen2);
      }
    });
    requestAnimationFrame(checkForOpponentsClearance);
  };
  var launchInvisibilityToggleFromDom = () => {
    launchInvisibilityToggle();
  };
  var launchInvisibilityToggle = (superSpeed = false) => {
    invisible = !invisible;
    heroContainer.style.opacity = invisible ? "0.3" : "1";
    heroContainer.style.zIndex = invisible ? "1000" : "3000";
    if (invisible) {
      const teleportAudio = document.getElementById(
        "teleport_audio"
      );
      teleportAudio.volume = 0.15;
      teleportAudio.play().then((val) => teleportAudio.currentTime = 0);
    }
    if (!invisible) {
      return;
    }
    setTimeout(launchInvisibilityToggle, INVISIBILITY_DURATION_IN_MILLISECONDS / (superSpeed ? CAMERA_SUPER_SPEED_MULTIPLICATOR : 1));
  };
  var quitChallengeFromMapClick = () => {
    runAudio.pause();
    const response = confirm("Vous \xEAtes sur un chemin p\xE9rilleux, vous ne pouvez pas regarder la carte. Voulez vous quitter le chemin perilleux et revenir au dernier point de sauvegarde? ");
    if (response) {
      window.location.replace(window.location.href);
    } else {
      runAudio.play();
    }
  };
  var openMap = (event) => {
    if (gameMode === 1 /* challenge */) {
      quitChallengeFromMapClick();
      return;
    }
    window.location.replace("http://localhost:3001/new_world");
  };
  window.launchInvisibilityToggle = launchInvisibilityToggleFromDom;
  window.openMap = openMap;
  var launchTransformation = () => {
    runAudio.volume = 0;
    swordAudio.volume = 0;
    bombAudio.volume = 0;
    epicAudio.pause();
    transformed = true;
    if (transformedAlready) {
      electricityAudio.volume = 0.7;
      transformationScreamAudio.volume = 0.1;
      transformationScreamAudio.play();
      setTimeout(() => transformedEpicAudio.play(), 1e3);
      setTimeout(() => electricityAudio.play(), 200);
      document.getElementById("transformation_background").style.display = "none";
      clearGameTimeouts();
      transformed = true;
      launchAnimationAndDeclareItLaunched(
        heroImage,
        0,
        "png",
        ASSETS_PATH_BASE + "/characters/transformed_hero/run",
        1,
        9,
        1,
        true,
        84 /* hero_transformation_run */
      );
      setTimeout(turnHeroTransformationOff, 15e3);
      return;
    }
    document.getElementById("transformation_background").style.display = "flex";
    preTransformed = true;
    clearEnemiesInstantly();
    bassAudio.play();
    setTimeout(() => electricityAudio.play(), 200);
    clearTimeoutAndLaunchNewOne(
      0 /* HERO */,
      setTimeout(() => {
        launchAnimationAndDeclareItLaunched(
          heroImage,
          0,
          "png",
          ASSETS_PATH_BASE + "/characters/transformed_hero/pre_run",
          1,
          8,
          1,
          true,
          83 /* hero_transformation_pre_run */
        );
        if (enemiesComingTimeout) {
          clearTimeout(enemiesComingTimeout);
        }
        clearTimeoutAndLaunchNewOne(
          0 /* HERO */,
          setTimeout(() => {
            triggerOpponentsApparition();
            document.getElementById("transformation_background").style.display = "none";
            transformationScreamAudio.play();
            electricityAudio.volume = 0.2;
            transformed = true;
            preTransformed = false;
            runAudio.volume = 0.7;
            swordAudio.volume = 0.65;
            bombAudio.volume = 0.12;
            progressBar.style.display = "none";
            launchAnimationAndDeclareItLaunched(
              heroImage,
              0,
              "png",
              ASSETS_PATH_BASE + "/characters/transformed_hero/run",
              1,
              9,
              1,
              true,
              84 /* hero_transformation_run */
            );
            setTimeout(turnHeroTransformationOff, 15e3);
          }, 5e3)
        );
      }, 500)
    );
  };
  var clearEnemiesInstantly = () => {
    ennemiesOnScreen.forEach((enemy, index) => {
      enemy.character.element.remove();
      ennemiesOnScreen.splice(index, 1);
      interruptAnimation(33 /* ghost_opponent_move */);
    });
  };
  var lightUpAnswerDataContainer = () => {
    answerDataValue.style.opacity = "1";
  };
  var clearAndHideAnswerDataContainer = () => {
    answerDataValue.style.opacity = "0";
  };
  var updateIdleTimerInterface = () => {
    idleTimeoutContainer.innerHTML = idleTimerValue.toString();
  };
  var interuptIdleTimer = () => {
    idleTimerValue = 5;
    updateIdleTimerInterface();
    idleTimeoutContainer.style.display = "none";
  };
  var launchIdleTimeout = () => {
    idleTimeoutContainer.style.display = "flex";
    const tryToUpdateTimerValue = () => {
      if (!runStopped) {
        return;
      }
      if (idleTimerValue === 0) {
        resumeRun();
        return;
      }
      idleTimeoutContainer.innerHTML = idleTimerValue.toString();
      idleTimerValue--;
      setTimeout(
        tryToUpdateTimerValue,
        1e3
      );
    };
    tryToUpdateTimerValue();
  };
  var launchDeathAnimation = () => {
    initHeroAnimations();
    ANIMATION_RUNNING_VALUES[79 /* camera_left_to_right */] = 0;
    APP_ELEMENTS_ANIMATION_QUEUE.hero.current_animation = null;
    APP_ELEMENTS_ANIMATION_QUEUE.hero.request_queue = [];
    const killHero2 = () => {
      launchAnimationAndDeclareItLaunched(
        heroImage,
        0,
        "png",
        ASSETS_PATH_BASE + "/characters/hero/death",
        1,
        6,
        1,
        false,
        9 /* hero_death */
      );
      clearGameTimeouts();
      if (enemiesComingTimeout) {
        clearTimeout(enemiesComingTimeout);
        enemiesComingTimeout = null;
      }
      ennemiesOnScreen.forEach(
        (enemy) => {
          ANIMATION_RUNNING_VALUES[getCharacterAnimationAccordingToType(enemy.character, 19 /* movement */).id] = 0;
        }
      );
      setTimeout(
        launchEndOfChallenge
      );
    };
    if (transformed) {
      transformed = false;
    }
    heroImage.src = ASSETS_PATH_BASE + "/characters/hero/death/1.png";
    setTimeout(killHero2, 1e3);
  };
  var stopCameraMovingToRight = () => {
    ANIMATION_RUNNING_VALUES[79 /* camera_left_to_right */] = 0;
  };
  var stopCameraMovingToLeft = () => {
    ANIMATION_RUNNING_VALUES[80 /* camera_right_to_left */] = 0;
  };
  var startCamera = (direction) => {
    const cameraAnimation = direction === 0 /* LEFT_TO_RIGHT */ ? 79 /* camera_left_to_right */ : 80 /* camera_right_to_left */;
    if (ANIMATION_RUNNING_VALUES[cameraAnimation] > 0) {
      return;
    }
    ANIMATION_RUNNING_VALUES[cameraAnimation]++;
  };
  var initHeroAnimations = () => {
    ANIMATION_RUNNING_VALUES[3 /* hero_run */] = 0;
    ANIMATION_RUNNING_VALUES[83 /* hero_transformation_pre_run */] = 0;
    ANIMATION_RUNNING_VALUES[84 /* hero_transformation_run */] = 0;
    ANIMATION_RUNNING_VALUES[8 /* hero_hurt */] = 0;
  };
  var animateLightning = () => {
    lightningImg.style.display = "block";
    launchAnimationAndDeclareItLaunched(
      lightningImg,
      0,
      "png",
      `assets/challenge/items/lightning`,
      1,
      17,
      1,
      true,
      89 /* lightning */,
      () => {
        lightningImg.style.display = "none";
      }
    );
  };
  var launchIdleLoop = (loopIndex = 0) => {
    const MAX_LOOP = 0;
    if (ANIMATION_RUNNING_VALUES[3 /* hero_run */] !== 0 || !heroIsAlive) {
      return;
    }
    if (loopIndex > MAX_LOOP) {
      loopIndex = 0;
    }
    const loops = [
      () => launchAnimation(heroCharacter, 17 /* idle */, false)
    ];
    loops[loopIndex]();
    setTimeout(
      () => launchIdleLoop(loopIndex + 1),
      loopIndex === 0 ? 8e3 : 5e3
    );
  };
  var createMapSets = () => {
    lastMapSetIndex = currentWorld.mapLayers.length - 1;
    for (let i = 1; i <= currentWorld.mapLayers.length; i++) {
      const lastSet = i === currentWorld.mapLayers.length ? true : false;
      const velocity = currentWorld.mapLayers[i - 1];
      createMapSet(`assets/challenge/maps/${currentWorld.name}/${i}.png`, velocity, `${i}`, lastSet);
    }
  };
  var initElementsIndexes = () => {
    const currentIndex = store.getState().persistedMap.currentIndex;
    store.dispatch(setStartIndex(currentIndex));
    store.dispatch(setEndIndex(currentIndex));
  };
  var setGameVolumes = () => {
    dragonAudio.volume = 0.05;
    epicAudio.volume = 0;
    windAudio.volume = 0.15;
    stepsInSwow.volume = 0.1;
    flameThrowerAudio.volume = 0.6;
    transitionAudio.volume = 0.15;
  };
  window.onload = () => {
    initChallengeProgressBar();
    setGameVolumes();
    initElementsIndexes();
    createMapSets();
    setInitialGameVolume();
    launchHardModeToggle();
    createGameAccordingToMode();
    updateScoreDisplay();
    detectCollision();
    checkForScreenUpdateFromLeftToRight(10);
    checkForOpponentsClearance();
    defineSwordReach();
    updateTransformationProgressBarDisplay();
    animateLightning();
  };
  var calculateHeroSize = () => {
    const heroFullWidthInScreenWidthPercentage = 31;
    heroContainer.style.width = `${heroFullWidthInScreenWidthPercentage * currentMapBlockHeightAndWidthComparedToScreen}%`;
  };
  var launchCinematic = () => {
    if (currentCinematicMode === 0 /* NONE */) {
      return;
    }
    const bottomDiv = document.getElementById("bottomDiv");
    bottomDiv.style.display = "none";
    dragonContainer.style.top = "20vh";
    const mapBlocks = document.querySelectorAll(".mapBlock");
    if (currentCinematicMode === 1 /* FIRST */) {
      currentMapBlockHeightAndWidthComparedToScreen = 0.65;
      updateHeroContainerBottom("17.5vh");
    } else {
      currentMapBlockHeightAndWidthComparedToScreen = 0.76;
      updateHeroContainerBottom("12vh");
    }
    mapBlocks.forEach((block) => {
      if (currentCinematicMode === 1 /* FIRST */) {
        block.classList.add("cinematicMapBlock1");
      } else {
        block.classList.add("cinematicMapBlock2");
      }
    });
    calculateHeroSize();
  };
  var updateHeroContainerBottom = (newBottomInVw) => {
    heroContainer.style.bottom = newBottomInVw;
  };
  var quitCinematic = () => {
    const bottomDiv = document.getElementById("bottomDiv");
    bottomDiv.style.display = "flex";
    currentCinematicMode = 0 /* NONE */;
    const mapBlocks = document.querySelectorAll(".mapBlock");
    mapBlocks.forEach((block) => {
      block.classList.remove("cinematicMapBlock1");
      block.classList.remove("cinematicMapBlock2");
    });
    currentMapBlockHeightAndWidthComparedToScreen = 1;
    calculateHeroSize();
    updateHeroContainerBottom("15.5vh");
    repositionMapBlocks();
  };
  var createGameAccordingToMode = () => {
    if (hardMode) {
      return;
    }
    epicAudio = document.getElementById(
      hardMode ? "hard_epic_audio" : "epic_audio"
    );
    epicAudio.volume = hardMode ? 1 : 1;
  };
  var launchHardModeToggle = () => {
    const modeParameter = getUrlParameter("mode");
    if (!modeParameter) {
      console.log("there is no mode parameter");
      return;
    }
    hardMode = modeParameter === "hard";
  };
  var getTransformationProgressValue = () => {
    return Math.floor(rewardStreak / TRANSFORMATION_THRESHOLD * 100);
  };
  var updateTransformationProgressBarDisplay = () => {
    const progress = document.getElementById("specialBarValue");
    progress.style.setProperty(
      "--progress",
      `${getTransformationProgressValue()}%`
    );
  };
  var defineSwordReach = () => {
    swordReach = window.innerWidth * 0.6;
  };
  var launchGame = () => {
    runAudio.play();
    heroRunning = true;
    gameLaunched = true;
    launchHeroRun();
    triggerOpponentsApparition();
  };
  var killAllAudios = () => {
    runAudio.pause();
    epicAudio.pause();
    transformedEpicAudio.pause();
  };
  var dragonImage = document.getElementById("dragon_img");
  var dragonContainer = document.getElementById("dragon_container");
  var soundEffectImage = document.getElementById("sound_effect_img_container");
  var displaySoundEffectImage = () => {
    soundEffectImage.style.display = "flex";
    setTimeout(
      () => soundEffectImage.style.display = "none",
      1e3
    );
  };
  var repositionMapBlocks = () => {
    let previousMapBlock = null;
    MAP_SETS.forEach(
      (mapSet) => {
        mapSet.maps.forEach(
          (map, mapIndex) => {
            if (mapIndex > 0) {
              map.style.left = `${previousMapBlock.getBoundingClientRect().left + previousMapBlock.getBoundingClientRect().width - 10}px`;
            }
            previousMapBlock = map;
          }
        );
      }
    );
  };
})();
//# sourceMappingURL=challenge.js.map
