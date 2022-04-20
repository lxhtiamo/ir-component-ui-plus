(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("vue"));
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["ir-component-ui-plus"] = factory(require("vue"));
	else
		root["ir-component-ui-plus"] = factory(root["Vue"]);
})((typeof self !== 'undefined' ? self : this), function(__WEBPACK_EXTERNAL_MODULE__8bbf__) {
return /******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "fb15");
/******/ })
/************************************************************************/
/******/ ({

/***/ "07b8":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = startOfDay;

var _index = _interopRequireDefault(__webpack_require__("07ea"));

var _index2 = _interopRequireDefault(__webpack_require__("0df7"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

/**
 * @name startOfDay
 * @category Day Helpers
 * @summary Return the start of a day for the given date.
 *
 * @description
 * Return the start of a day for the given date.
 * The result will be in the local timezone.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the original date
 * @returns {Date} the start of a day
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // The start of a day for 2 September 2014 11:55:00:
 * const result = startOfDay(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Sep 02 2014 00:00:00
 */
function startOfDay(dirtyDate) {
  (0, _index2.default)(1, arguments);
  var date = (0, _index.default)(dirtyDate);
  date.setHours(0, 0, 0, 0);
  return date;
}

module.exports = exports.default;

/***/ }),

/***/ "07ea":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = toDate;

var _index = _interopRequireDefault(__webpack_require__("0df7"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

/**
 * @name toDate
 * @category Common Helpers
 * @summary Convert the given argument to an instance of Date.
 *
 * @description
 * Convert the given argument to an instance of Date.
 *
 * If the argument is an instance of Date, the function returns its clone.
 *
 * If the argument is a number, it is treated as a timestamp.
 *
 * If the argument is none of the above, the function returns Invalid Date.
 *
 * **Note**: *all* Date arguments passed to any *date-fns* function is processed by `toDate`.
 *
 * @param {Date|Number} argument - the value to convert
 * @returns {Date} the parsed date in the local time zone
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // Clone the date:
 * const result = toDate(new Date(2014, 1, 11, 11, 30, 30))
 * //=> Tue Feb 11 2014 11:30:30
 *
 * @example
 * // Convert the timestamp to date:
 * const result = toDate(1392098430000)
 * //=> Tue Feb 11 2014 11:30:30
 */
function toDate(argument) {
  (0, _index.default)(1, arguments);
  var argStr = Object.prototype.toString.call(argument); // Clone the date

  if (argument instanceof Date || typeof argument === 'object' && argStr === '[object Date]') {
    // Prevent the date to lose the milliseconds when passed to new Date() in IE10
    return new Date(argument.getTime());
  } else if (typeof argument === 'number' || argStr === '[object Number]') {
    return new Date(argument);
  } else {
    if ((typeof argument === 'string' || argStr === '[object String]') && typeof console !== 'undefined') {
      // eslint-disable-next-line no-console
      console.warn("Starting with v2.0.0-beta.1 date-fns doesn't accept strings as date arguments. Please use `parseISO` to parse strings. See: https://git.io/fjule"); // eslint-disable-next-line no-console

      console.warn(new Error().stack);
    }

    return new Date(NaN);
  }
}

module.exports = exports.default;

/***/ }),

/***/ "0c4f":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = differenceInCalendarDays;

var _index = _interopRequireDefault(__webpack_require__("a31d"));

var _index2 = _interopRequireDefault(__webpack_require__("07b8"));

var _index3 = _interopRequireDefault(__webpack_require__("0df7"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var MILLISECONDS_IN_DAY = 86400000;
/**
 * @name differenceInCalendarDays
 * @category Day Helpers
 * @summary Get the number of calendar days between the given dates.
 *
 * @description
 * Get the number of calendar days between the given dates. This means that the times are removed
 * from the dates and then the difference in days is calculated.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of calendar days
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many calendar days are between
 * // 2 July 2011 23:00:00 and 2 July 2012 00:00:00?
 * const result = differenceInCalendarDays(
 *   new Date(2012, 6, 2, 0, 0),
 *   new Date(2011, 6, 2, 23, 0)
 * )
 * //=> 366
 * // How many calendar days are between
 * // 2 July 2011 23:59:00 and 3 July 2011 00:01:00?
 * const result = differenceInCalendarDays(
 *   new Date(2011, 6, 3, 0, 1),
 *   new Date(2011, 6, 2, 23, 59)
 * )
 * //=> 1
 */

function differenceInCalendarDays(dirtyDateLeft, dirtyDateRight) {
  (0, _index3.default)(2, arguments);
  var startOfDayLeft = (0, _index2.default)(dirtyDateLeft);
  var startOfDayRight = (0, _index2.default)(dirtyDateRight);
  var timestampLeft = startOfDayLeft.getTime() - (0, _index.default)(startOfDayLeft);
  var timestampRight = startOfDayRight.getTime() - (0, _index.default)(startOfDayRight); // Round the number of days to the nearest integer
  // because the number of milliseconds in a day is not constant
  // (e.g. it's different in the day of the daylight saving time clock shift)

  return Math.round((timestampLeft - timestampRight) / MILLISECONDS_IN_DAY);
}

module.exports = exports.default;

/***/ }),

/***/ "0df7":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = requiredArgs;

function requiredArgs(required, args) {
  if (args.length < required) {
    throw new TypeError(required + ' argument' + (required > 1 ? 's' : '') + ' required, but only ' + args.length + ' present');
  }
}

module.exports = exports.default;

/***/ }),

/***/ "3c4e":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var isMergeableObject = function isMergeableObject(value) {
	return isNonNullObject(value)
		&& !isSpecial(value)
};

function isNonNullObject(value) {
	return !!value && typeof value === 'object'
}

function isSpecial(value) {
	var stringValue = Object.prototype.toString.call(value);

	return stringValue === '[object RegExp]'
		|| stringValue === '[object Date]'
		|| isReactElement(value)
}

// see https://github.com/facebook/react/blob/b5ac963fb791d1298e7f396236383bc955f916c1/src/isomorphic/classic/element/ReactElement.js#L21-L25
var canUseSymbol = typeof Symbol === 'function' && Symbol.for;
var REACT_ELEMENT_TYPE = canUseSymbol ? Symbol.for('react.element') : 0xeac7;

function isReactElement(value) {
	return value.$$typeof === REACT_ELEMENT_TYPE
}

function emptyTarget(val) {
	return Array.isArray(val) ? [] : {}
}

function cloneUnlessOtherwiseSpecified(value, options) {
	return (options.clone !== false && options.isMergeableObject(value))
		? deepmerge(emptyTarget(value), value, options)
		: value
}

function defaultArrayMerge(target, source, options) {
	return target.concat(source).map(function(element) {
		return cloneUnlessOtherwiseSpecified(element, options)
	})
}

function getMergeFunction(key, options) {
	if (!options.customMerge) {
		return deepmerge
	}
	var customMerge = options.customMerge(key);
	return typeof customMerge === 'function' ? customMerge : deepmerge
}

function getEnumerableOwnPropertySymbols(target) {
	return Object.getOwnPropertySymbols
		? Object.getOwnPropertySymbols(target).filter(function(symbol) {
			return target.propertyIsEnumerable(symbol)
		})
		: []
}

function getKeys(target) {
	return Object.keys(target).concat(getEnumerableOwnPropertySymbols(target))
}

function propertyIsOnObject(object, property) {
	try {
		return property in object
	} catch(_) {
		return false
	}
}

// Protects from prototype poisoning and unexpected merging up the prototype chain.
function propertyIsUnsafe(target, key) {
	return propertyIsOnObject(target, key) // Properties are safe to merge if they don't exist in the target yet,
		&& !(Object.hasOwnProperty.call(target, key) // unsafe if they exist up the prototype chain,
			&& Object.propertyIsEnumerable.call(target, key)) // and also unsafe if they're nonenumerable.
}

function mergeObject(target, source, options) {
	var destination = {};
	if (options.isMergeableObject(target)) {
		getKeys(target).forEach(function(key) {
			destination[key] = cloneUnlessOtherwiseSpecified(target[key], options);
		});
	}
	getKeys(source).forEach(function(key) {
		if (propertyIsUnsafe(target, key)) {
			return
		}

		if (propertyIsOnObject(target, key) && options.isMergeableObject(source[key])) {
			destination[key] = getMergeFunction(key, options)(target[key], source[key], options);
		} else {
			destination[key] = cloneUnlessOtherwiseSpecified(source[key], options);
		}
	});
	return destination
}

function deepmerge(target, source, options) {
	options = options || {};
	options.arrayMerge = options.arrayMerge || defaultArrayMerge;
	options.isMergeableObject = options.isMergeableObject || isMergeableObject;
	// cloneUnlessOtherwiseSpecified is added to `options` so that custom arrayMerge()
	// implementations can use it. The caller may not replace it.
	options.cloneUnlessOtherwiseSpecified = cloneUnlessOtherwiseSpecified;

	var sourceIsArray = Array.isArray(source);
	var targetIsArray = Array.isArray(target);
	var sourceAndTargetTypesMatch = sourceIsArray === targetIsArray;

	if (!sourceAndTargetTypesMatch) {
		return cloneUnlessOtherwiseSpecified(source, options)
	} else if (sourceIsArray) {
		return options.arrayMerge(target, source, options)
	} else {
		return mergeObject(target, source, options)
	}
}

deepmerge.all = function deepmergeAll(array, options) {
	if (!Array.isArray(array)) {
		throw new Error('first argument should be an array')
	}

	return array.reduce(function(prev, next) {
		return deepmerge(prev, next, options)
	}, {})
};

var deepmerge_1 = deepmerge;

module.exports = deepmerge_1;


/***/ }),

/***/ "58ee":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = differenceInDays;

var _index = _interopRequireDefault(__webpack_require__("07ea"));

var _index2 = _interopRequireDefault(__webpack_require__("0c4f"));

var _index3 = _interopRequireDefault(__webpack_require__("0df7"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

// Like `compareAsc` but uses local time not UTC, which is needed
// for accurate equality comparisons of UTC timestamps that end up
// having the same representation in local time, e.g. one hour before
// DST ends vs. the instant that DST ends.
function compareLocalAsc(dateLeft, dateRight) {
  var diff = dateLeft.getFullYear() - dateRight.getFullYear() || dateLeft.getMonth() - dateRight.getMonth() || dateLeft.getDate() - dateRight.getDate() || dateLeft.getHours() - dateRight.getHours() || dateLeft.getMinutes() - dateRight.getMinutes() || dateLeft.getSeconds() - dateRight.getSeconds() || dateLeft.getMilliseconds() - dateRight.getMilliseconds();

  if (diff < 0) {
    return -1;
  } else if (diff > 0) {
    return 1; // Return 0 if diff is 0; return NaN if diff is NaN
  } else {
    return diff;
  }
}
/**
 * @name differenceInDays
 * @category Day Helpers
 * @summary Get the number of full days between the given dates.
 *
 * @description
 * Get the number of full day periods between two dates. Fractional days are
 * truncated towards zero.
 *
 * One "full day" is the distance between a local time in one day to the same
 * local time on the next or previous day. A full day can sometimes be less than
 * or more than 24 hours if a daylight savings change happens between two dates.
 *
 * To ignore DST and only measure exact 24-hour periods, use this instead:
 * `Math.floor(differenceInHours(dateLeft, dateRight)/24)|0`.
 *
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of full days according to the local timezone
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many full days are between
 * // 2 July 2011 23:00:00 and 2 July 2012 00:00:00?
 * const result = differenceInDays(
 *   new Date(2012, 6, 2, 0, 0),
 *   new Date(2011, 6, 2, 23, 0)
 * )
 * //=> 365
 * // How many full days are between
 * // 2 July 2011 23:59:00 and 3 July 2011 00:01:00?
 * const result = differenceInDays(
 *   new Date(2011, 6, 3, 0, 1),
 *   new Date(2011, 6, 2, 23, 59)
 * )
 * //=> 0
 * // How many full days are between
 * // 1 March 2020 0:00 and 1 June 2020 0:00 ?
 * // Note: because local time is used, the
 * // result will always be 92 days, even in
 * // time zones where DST starts and the
 * // period has only 92*24-1 hours.
 * const result = differenceInDays(
 *   new Date(2020, 5, 1),
 *   new Date(2020, 2, 1)
 * )
//=> 92
 */


function differenceInDays(dirtyDateLeft, dirtyDateRight) {
  (0, _index3.default)(2, arguments);
  var dateLeft = (0, _index.default)(dirtyDateLeft);
  var dateRight = (0, _index.default)(dirtyDateRight);
  var sign = compareLocalAsc(dateLeft, dateRight);
  var difference = Math.abs((0, _index2.default)(dateLeft, dateRight));
  dateLeft.setDate(dateLeft.getDate() - sign * difference); // Math.abs(diff in full days - diff in calendar days) === 1 if last calendar day is not full
  // If so, result must be decreased by 1 in absolute value

  var isLastDayNotFull = Number(compareLocalAsc(dateLeft, dateRight) === -sign);
  var result = sign * (difference - isLastDayNotFull); // Prevent negative zero

  return result === 0 ? 0 : result;
}

module.exports = exports.default;

/***/ }),

/***/ "6b0d":
/***/ (function(module, exports, __webpack_require__) {

"use strict";

Object.defineProperty(exports, "__esModule", { value: true });
// runtime helper for setting properties on components
// in a tree-shakable way
exports.default = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
        target[key] = val;
    }
    return target;
};


/***/ }),

/***/ "6dd8":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(global) {/**
 * A collection of shims that provide minimal functionality of the ES6 collections.
 *
 * These implementations are not meant to be used outside of the ResizeObserver
 * modules as they cover only a limited range of use cases.
 */
/* eslint-disable require-jsdoc, valid-jsdoc */
var MapShim = (function () {
    if (typeof Map !== 'undefined') {
        return Map;
    }
    /**
     * Returns index in provided array that matches the specified key.
     *
     * @param {Array<Array>} arr
     * @param {*} key
     * @returns {number}
     */
    function getIndex(arr, key) {
        var result = -1;
        arr.some(function (entry, index) {
            if (entry[0] === key) {
                result = index;
                return true;
            }
            return false;
        });
        return result;
    }
    return /** @class */ (function () {
        function class_1() {
            this.__entries__ = [];
        }
        Object.defineProperty(class_1.prototype, "size", {
            /**
             * @returns {boolean}
             */
            get: function () {
                return this.__entries__.length;
            },
            enumerable: true,
            configurable: true
        });
        /**
         * @param {*} key
         * @returns {*}
         */
        class_1.prototype.get = function (key) {
            var index = getIndex(this.__entries__, key);
            var entry = this.__entries__[index];
            return entry && entry[1];
        };
        /**
         * @param {*} key
         * @param {*} value
         * @returns {void}
         */
        class_1.prototype.set = function (key, value) {
            var index = getIndex(this.__entries__, key);
            if (~index) {
                this.__entries__[index][1] = value;
            }
            else {
                this.__entries__.push([key, value]);
            }
        };
        /**
         * @param {*} key
         * @returns {void}
         */
        class_1.prototype.delete = function (key) {
            var entries = this.__entries__;
            var index = getIndex(entries, key);
            if (~index) {
                entries.splice(index, 1);
            }
        };
        /**
         * @param {*} key
         * @returns {void}
         */
        class_1.prototype.has = function (key) {
            return !!~getIndex(this.__entries__, key);
        };
        /**
         * @returns {void}
         */
        class_1.prototype.clear = function () {
            this.__entries__.splice(0);
        };
        /**
         * @param {Function} callback
         * @param {*} [ctx=null]
         * @returns {void}
         */
        class_1.prototype.forEach = function (callback, ctx) {
            if (ctx === void 0) { ctx = null; }
            for (var _i = 0, _a = this.__entries__; _i < _a.length; _i++) {
                var entry = _a[_i];
                callback.call(ctx, entry[1], entry[0]);
            }
        };
        return class_1;
    }());
})();

/**
 * Detects whether window and document objects are available in current environment.
 */
var isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined' && window.document === document;

// Returns global object of a current environment.
var global$1 = (function () {
    if (typeof global !== 'undefined' && global.Math === Math) {
        return global;
    }
    if (typeof self !== 'undefined' && self.Math === Math) {
        return self;
    }
    if (typeof window !== 'undefined' && window.Math === Math) {
        return window;
    }
    // eslint-disable-next-line no-new-func
    return Function('return this')();
})();

/**
 * A shim for the requestAnimationFrame which falls back to the setTimeout if
 * first one is not supported.
 *
 * @returns {number} Requests' identifier.
 */
var requestAnimationFrame$1 = (function () {
    if (typeof requestAnimationFrame === 'function') {
        // It's required to use a bounded function because IE sometimes throws
        // an "Invalid calling object" error if rAF is invoked without the global
        // object on the left hand side.
        return requestAnimationFrame.bind(global$1);
    }
    return function (callback) { return setTimeout(function () { return callback(Date.now()); }, 1000 / 60); };
})();

// Defines minimum timeout before adding a trailing call.
var trailingTimeout = 2;
/**
 * Creates a wrapper function which ensures that provided callback will be
 * invoked only once during the specified delay period.
 *
 * @param {Function} callback - Function to be invoked after the delay period.
 * @param {number} delay - Delay after which to invoke callback.
 * @returns {Function}
 */
function throttle (callback, delay) {
    var leadingCall = false, trailingCall = false, lastCallTime = 0;
    /**
     * Invokes the original callback function and schedules new invocation if
     * the "proxy" was called during current request.
     *
     * @returns {void}
     */
    function resolvePending() {
        if (leadingCall) {
            leadingCall = false;
            callback();
        }
        if (trailingCall) {
            proxy();
        }
    }
    /**
     * Callback invoked after the specified delay. It will further postpone
     * invocation of the original function delegating it to the
     * requestAnimationFrame.
     *
     * @returns {void}
     */
    function timeoutCallback() {
        requestAnimationFrame$1(resolvePending);
    }
    /**
     * Schedules invocation of the original function.
     *
     * @returns {void}
     */
    function proxy() {
        var timeStamp = Date.now();
        if (leadingCall) {
            // Reject immediately following calls.
            if (timeStamp - lastCallTime < trailingTimeout) {
                return;
            }
            // Schedule new call to be in invoked when the pending one is resolved.
            // This is important for "transitions" which never actually start
            // immediately so there is a chance that we might miss one if change
            // happens amids the pending invocation.
            trailingCall = true;
        }
        else {
            leadingCall = true;
            trailingCall = false;
            setTimeout(timeoutCallback, delay);
        }
        lastCallTime = timeStamp;
    }
    return proxy;
}

// Minimum delay before invoking the update of observers.
var REFRESH_DELAY = 20;
// A list of substrings of CSS properties used to find transition events that
// might affect dimensions of observed elements.
var transitionKeys = ['top', 'right', 'bottom', 'left', 'width', 'height', 'size', 'weight'];
// Check if MutationObserver is available.
var mutationObserverSupported = typeof MutationObserver !== 'undefined';
/**
 * Singleton controller class which handles updates of ResizeObserver instances.
 */
var ResizeObserverController = /** @class */ (function () {
    /**
     * Creates a new instance of ResizeObserverController.
     *
     * @private
     */
    function ResizeObserverController() {
        /**
         * Indicates whether DOM listeners have been added.
         *
         * @private {boolean}
         */
        this.connected_ = false;
        /**
         * Tells that controller has subscribed for Mutation Events.
         *
         * @private {boolean}
         */
        this.mutationEventsAdded_ = false;
        /**
         * Keeps reference to the instance of MutationObserver.
         *
         * @private {MutationObserver}
         */
        this.mutationsObserver_ = null;
        /**
         * A list of connected observers.
         *
         * @private {Array<ResizeObserverSPI>}
         */
        this.observers_ = [];
        this.onTransitionEnd_ = this.onTransitionEnd_.bind(this);
        this.refresh = throttle(this.refresh.bind(this), REFRESH_DELAY);
    }
    /**
     * Adds observer to observers list.
     *
     * @param {ResizeObserverSPI} observer - Observer to be added.
     * @returns {void}
     */
    ResizeObserverController.prototype.addObserver = function (observer) {
        if (!~this.observers_.indexOf(observer)) {
            this.observers_.push(observer);
        }
        // Add listeners if they haven't been added yet.
        if (!this.connected_) {
            this.connect_();
        }
    };
    /**
     * Removes observer from observers list.
     *
     * @param {ResizeObserverSPI} observer - Observer to be removed.
     * @returns {void}
     */
    ResizeObserverController.prototype.removeObserver = function (observer) {
        var observers = this.observers_;
        var index = observers.indexOf(observer);
        // Remove observer if it's present in registry.
        if (~index) {
            observers.splice(index, 1);
        }
        // Remove listeners if controller has no connected observers.
        if (!observers.length && this.connected_) {
            this.disconnect_();
        }
    };
    /**
     * Invokes the update of observers. It will continue running updates insofar
     * it detects changes.
     *
     * @returns {void}
     */
    ResizeObserverController.prototype.refresh = function () {
        var changesDetected = this.updateObservers_();
        // Continue running updates if changes have been detected as there might
        // be future ones caused by CSS transitions.
        if (changesDetected) {
            this.refresh();
        }
    };
    /**
     * Updates every observer from observers list and notifies them of queued
     * entries.
     *
     * @private
     * @returns {boolean} Returns "true" if any observer has detected changes in
     *      dimensions of it's elements.
     */
    ResizeObserverController.prototype.updateObservers_ = function () {
        // Collect observers that have active observations.
        var activeObservers = this.observers_.filter(function (observer) {
            return observer.gatherActive(), observer.hasActive();
        });
        // Deliver notifications in a separate cycle in order to avoid any
        // collisions between observers, e.g. when multiple instances of
        // ResizeObserver are tracking the same element and the callback of one
        // of them changes content dimensions of the observed target. Sometimes
        // this may result in notifications being blocked for the rest of observers.
        activeObservers.forEach(function (observer) { return observer.broadcastActive(); });
        return activeObservers.length > 0;
    };
    /**
     * Initializes DOM listeners.
     *
     * @private
     * @returns {void}
     */
    ResizeObserverController.prototype.connect_ = function () {
        // Do nothing if running in a non-browser environment or if listeners
        // have been already added.
        if (!isBrowser || this.connected_) {
            return;
        }
        // Subscription to the "Transitionend" event is used as a workaround for
        // delayed transitions. This way it's possible to capture at least the
        // final state of an element.
        document.addEventListener('transitionend', this.onTransitionEnd_);
        window.addEventListener('resize', this.refresh);
        if (mutationObserverSupported) {
            this.mutationsObserver_ = new MutationObserver(this.refresh);
            this.mutationsObserver_.observe(document, {
                attributes: true,
                childList: true,
                characterData: true,
                subtree: true
            });
        }
        else {
            document.addEventListener('DOMSubtreeModified', this.refresh);
            this.mutationEventsAdded_ = true;
        }
        this.connected_ = true;
    };
    /**
     * Removes DOM listeners.
     *
     * @private
     * @returns {void}
     */
    ResizeObserverController.prototype.disconnect_ = function () {
        // Do nothing if running in a non-browser environment or if listeners
        // have been already removed.
        if (!isBrowser || !this.connected_) {
            return;
        }
        document.removeEventListener('transitionend', this.onTransitionEnd_);
        window.removeEventListener('resize', this.refresh);
        if (this.mutationsObserver_) {
            this.mutationsObserver_.disconnect();
        }
        if (this.mutationEventsAdded_) {
            document.removeEventListener('DOMSubtreeModified', this.refresh);
        }
        this.mutationsObserver_ = null;
        this.mutationEventsAdded_ = false;
        this.connected_ = false;
    };
    /**
     * "Transitionend" event handler.
     *
     * @private
     * @param {TransitionEvent} event
     * @returns {void}
     */
    ResizeObserverController.prototype.onTransitionEnd_ = function (_a) {
        var _b = _a.propertyName, propertyName = _b === void 0 ? '' : _b;
        // Detect whether transition may affect dimensions of an element.
        var isReflowProperty = transitionKeys.some(function (key) {
            return !!~propertyName.indexOf(key);
        });
        if (isReflowProperty) {
            this.refresh();
        }
    };
    /**
     * Returns instance of the ResizeObserverController.
     *
     * @returns {ResizeObserverController}
     */
    ResizeObserverController.getInstance = function () {
        if (!this.instance_) {
            this.instance_ = new ResizeObserverController();
        }
        return this.instance_;
    };
    /**
     * Holds reference to the controller's instance.
     *
     * @private {ResizeObserverController}
     */
    ResizeObserverController.instance_ = null;
    return ResizeObserverController;
}());

/**
 * Defines non-writable/enumerable properties of the provided target object.
 *
 * @param {Object} target - Object for which to define properties.
 * @param {Object} props - Properties to be defined.
 * @returns {Object} Target object.
 */
var defineConfigurable = (function (target, props) {
    for (var _i = 0, _a = Object.keys(props); _i < _a.length; _i++) {
        var key = _a[_i];
        Object.defineProperty(target, key, {
            value: props[key],
            enumerable: false,
            writable: false,
            configurable: true
        });
    }
    return target;
});

/**
 * Returns the global object associated with provided element.
 *
 * @param {Object} target
 * @returns {Object}
 */
var getWindowOf = (function (target) {
    // Assume that the element is an instance of Node, which means that it
    // has the "ownerDocument" property from which we can retrieve a
    // corresponding global object.
    var ownerGlobal = target && target.ownerDocument && target.ownerDocument.defaultView;
    // Return the local global object if it's not possible extract one from
    // provided element.
    return ownerGlobal || global$1;
});

// Placeholder of an empty content rectangle.
var emptyRect = createRectInit(0, 0, 0, 0);
/**
 * Converts provided string to a number.
 *
 * @param {number|string} value
 * @returns {number}
 */
function toFloat(value) {
    return parseFloat(value) || 0;
}
/**
 * Extracts borders size from provided styles.
 *
 * @param {CSSStyleDeclaration} styles
 * @param {...string} positions - Borders positions (top, right, ...)
 * @returns {number}
 */
function getBordersSize(styles) {
    var positions = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        positions[_i - 1] = arguments[_i];
    }
    return positions.reduce(function (size, position) {
        var value = styles['border-' + position + '-width'];
        return size + toFloat(value);
    }, 0);
}
/**
 * Extracts paddings sizes from provided styles.
 *
 * @param {CSSStyleDeclaration} styles
 * @returns {Object} Paddings box.
 */
function getPaddings(styles) {
    var positions = ['top', 'right', 'bottom', 'left'];
    var paddings = {};
    for (var _i = 0, positions_1 = positions; _i < positions_1.length; _i++) {
        var position = positions_1[_i];
        var value = styles['padding-' + position];
        paddings[position] = toFloat(value);
    }
    return paddings;
}
/**
 * Calculates content rectangle of provided SVG element.
 *
 * @param {SVGGraphicsElement} target - Element content rectangle of which needs
 *      to be calculated.
 * @returns {DOMRectInit}
 */
function getSVGContentRect(target) {
    var bbox = target.getBBox();
    return createRectInit(0, 0, bbox.width, bbox.height);
}
/**
 * Calculates content rectangle of provided HTMLElement.
 *
 * @param {HTMLElement} target - Element for which to calculate the content rectangle.
 * @returns {DOMRectInit}
 */
function getHTMLElementContentRect(target) {
    // Client width & height properties can't be
    // used exclusively as they provide rounded values.
    var clientWidth = target.clientWidth, clientHeight = target.clientHeight;
    // By this condition we can catch all non-replaced inline, hidden and
    // detached elements. Though elements with width & height properties less
    // than 0.5 will be discarded as well.
    //
    // Without it we would need to implement separate methods for each of
    // those cases and it's not possible to perform a precise and performance
    // effective test for hidden elements. E.g. even jQuery's ':visible' filter
    // gives wrong results for elements with width & height less than 0.5.
    if (!clientWidth && !clientHeight) {
        return emptyRect;
    }
    var styles = getWindowOf(target).getComputedStyle(target);
    var paddings = getPaddings(styles);
    var horizPad = paddings.left + paddings.right;
    var vertPad = paddings.top + paddings.bottom;
    // Computed styles of width & height are being used because they are the
    // only dimensions available to JS that contain non-rounded values. It could
    // be possible to utilize the getBoundingClientRect if only it's data wasn't
    // affected by CSS transformations let alone paddings, borders and scroll bars.
    var width = toFloat(styles.width), height = toFloat(styles.height);
    // Width & height include paddings and borders when the 'border-box' box
    // model is applied (except for IE).
    if (styles.boxSizing === 'border-box') {
        // Following conditions are required to handle Internet Explorer which
        // doesn't include paddings and borders to computed CSS dimensions.
        //
        // We can say that if CSS dimensions + paddings are equal to the "client"
        // properties then it's either IE, and thus we don't need to subtract
        // anything, or an element merely doesn't have paddings/borders styles.
        if (Math.round(width + horizPad) !== clientWidth) {
            width -= getBordersSize(styles, 'left', 'right') + horizPad;
        }
        if (Math.round(height + vertPad) !== clientHeight) {
            height -= getBordersSize(styles, 'top', 'bottom') + vertPad;
        }
    }
    // Following steps can't be applied to the document's root element as its
    // client[Width/Height] properties represent viewport area of the window.
    // Besides, it's as well not necessary as the <html> itself neither has
    // rendered scroll bars nor it can be clipped.
    if (!isDocumentElement(target)) {
        // In some browsers (only in Firefox, actually) CSS width & height
        // include scroll bars size which can be removed at this step as scroll
        // bars are the only difference between rounded dimensions + paddings
        // and "client" properties, though that is not always true in Chrome.
        var vertScrollbar = Math.round(width + horizPad) - clientWidth;
        var horizScrollbar = Math.round(height + vertPad) - clientHeight;
        // Chrome has a rather weird rounding of "client" properties.
        // E.g. for an element with content width of 314.2px it sometimes gives
        // the client width of 315px and for the width of 314.7px it may give
        // 314px. And it doesn't happen all the time. So just ignore this delta
        // as a non-relevant.
        if (Math.abs(vertScrollbar) !== 1) {
            width -= vertScrollbar;
        }
        if (Math.abs(horizScrollbar) !== 1) {
            height -= horizScrollbar;
        }
    }
    return createRectInit(paddings.left, paddings.top, width, height);
}
/**
 * Checks whether provided element is an instance of the SVGGraphicsElement.
 *
 * @param {Element} target - Element to be checked.
 * @returns {boolean}
 */
var isSVGGraphicsElement = (function () {
    // Some browsers, namely IE and Edge, don't have the SVGGraphicsElement
    // interface.
    if (typeof SVGGraphicsElement !== 'undefined') {
        return function (target) { return target instanceof getWindowOf(target).SVGGraphicsElement; };
    }
    // If it's so, then check that element is at least an instance of the
    // SVGElement and that it has the "getBBox" method.
    // eslint-disable-next-line no-extra-parens
    return function (target) { return (target instanceof getWindowOf(target).SVGElement &&
        typeof target.getBBox === 'function'); };
})();
/**
 * Checks whether provided element is a document element (<html>).
 *
 * @param {Element} target - Element to be checked.
 * @returns {boolean}
 */
function isDocumentElement(target) {
    return target === getWindowOf(target).document.documentElement;
}
/**
 * Calculates an appropriate content rectangle for provided html or svg element.
 *
 * @param {Element} target - Element content rectangle of which needs to be calculated.
 * @returns {DOMRectInit}
 */
function getContentRect(target) {
    if (!isBrowser) {
        return emptyRect;
    }
    if (isSVGGraphicsElement(target)) {
        return getSVGContentRect(target);
    }
    return getHTMLElementContentRect(target);
}
/**
 * Creates rectangle with an interface of the DOMRectReadOnly.
 * Spec: https://drafts.fxtf.org/geometry/#domrectreadonly
 *
 * @param {DOMRectInit} rectInit - Object with rectangle's x/y coordinates and dimensions.
 * @returns {DOMRectReadOnly}
 */
function createReadOnlyRect(_a) {
    var x = _a.x, y = _a.y, width = _a.width, height = _a.height;
    // If DOMRectReadOnly is available use it as a prototype for the rectangle.
    var Constr = typeof DOMRectReadOnly !== 'undefined' ? DOMRectReadOnly : Object;
    var rect = Object.create(Constr.prototype);
    // Rectangle's properties are not writable and non-enumerable.
    defineConfigurable(rect, {
        x: x, y: y, width: width, height: height,
        top: y,
        right: x + width,
        bottom: height + y,
        left: x
    });
    return rect;
}
/**
 * Creates DOMRectInit object based on the provided dimensions and the x/y coordinates.
 * Spec: https://drafts.fxtf.org/geometry/#dictdef-domrectinit
 *
 * @param {number} x - X coordinate.
 * @param {number} y - Y coordinate.
 * @param {number} width - Rectangle's width.
 * @param {number} height - Rectangle's height.
 * @returns {DOMRectInit}
 */
function createRectInit(x, y, width, height) {
    return { x: x, y: y, width: width, height: height };
}

/**
 * Class that is responsible for computations of the content rectangle of
 * provided DOM element and for keeping track of it's changes.
 */
var ResizeObservation = /** @class */ (function () {
    /**
     * Creates an instance of ResizeObservation.
     *
     * @param {Element} target - Element to be observed.
     */
    function ResizeObservation(target) {
        /**
         * Broadcasted width of content rectangle.
         *
         * @type {number}
         */
        this.broadcastWidth = 0;
        /**
         * Broadcasted height of content rectangle.
         *
         * @type {number}
         */
        this.broadcastHeight = 0;
        /**
         * Reference to the last observed content rectangle.
         *
         * @private {DOMRectInit}
         */
        this.contentRect_ = createRectInit(0, 0, 0, 0);
        this.target = target;
    }
    /**
     * Updates content rectangle and tells whether it's width or height properties
     * have changed since the last broadcast.
     *
     * @returns {boolean}
     */
    ResizeObservation.prototype.isActive = function () {
        var rect = getContentRect(this.target);
        this.contentRect_ = rect;
        return (rect.width !== this.broadcastWidth ||
            rect.height !== this.broadcastHeight);
    };
    /**
     * Updates 'broadcastWidth' and 'broadcastHeight' properties with a data
     * from the corresponding properties of the last observed content rectangle.
     *
     * @returns {DOMRectInit} Last observed content rectangle.
     */
    ResizeObservation.prototype.broadcastRect = function () {
        var rect = this.contentRect_;
        this.broadcastWidth = rect.width;
        this.broadcastHeight = rect.height;
        return rect;
    };
    return ResizeObservation;
}());

var ResizeObserverEntry = /** @class */ (function () {
    /**
     * Creates an instance of ResizeObserverEntry.
     *
     * @param {Element} target - Element that is being observed.
     * @param {DOMRectInit} rectInit - Data of the element's content rectangle.
     */
    function ResizeObserverEntry(target, rectInit) {
        var contentRect = createReadOnlyRect(rectInit);
        // According to the specification following properties are not writable
        // and are also not enumerable in the native implementation.
        //
        // Property accessors are not being used as they'd require to define a
        // private WeakMap storage which may cause memory leaks in browsers that
        // don't support this type of collections.
        defineConfigurable(this, { target: target, contentRect: contentRect });
    }
    return ResizeObserverEntry;
}());

var ResizeObserverSPI = /** @class */ (function () {
    /**
     * Creates a new instance of ResizeObserver.
     *
     * @param {ResizeObserverCallback} callback - Callback function that is invoked
     *      when one of the observed elements changes it's content dimensions.
     * @param {ResizeObserverController} controller - Controller instance which
     *      is responsible for the updates of observer.
     * @param {ResizeObserver} callbackCtx - Reference to the public
     *      ResizeObserver instance which will be passed to callback function.
     */
    function ResizeObserverSPI(callback, controller, callbackCtx) {
        /**
         * Collection of resize observations that have detected changes in dimensions
         * of elements.
         *
         * @private {Array<ResizeObservation>}
         */
        this.activeObservations_ = [];
        /**
         * Registry of the ResizeObservation instances.
         *
         * @private {Map<Element, ResizeObservation>}
         */
        this.observations_ = new MapShim();
        if (typeof callback !== 'function') {
            throw new TypeError('The callback provided as parameter 1 is not a function.');
        }
        this.callback_ = callback;
        this.controller_ = controller;
        this.callbackCtx_ = callbackCtx;
    }
    /**
     * Starts observing provided element.
     *
     * @param {Element} target - Element to be observed.
     * @returns {void}
     */
    ResizeObserverSPI.prototype.observe = function (target) {
        if (!arguments.length) {
            throw new TypeError('1 argument required, but only 0 present.');
        }
        // Do nothing if current environment doesn't have the Element interface.
        if (typeof Element === 'undefined' || !(Element instanceof Object)) {
            return;
        }
        if (!(target instanceof getWindowOf(target).Element)) {
            throw new TypeError('parameter 1 is not of type "Element".');
        }
        var observations = this.observations_;
        // Do nothing if element is already being observed.
        if (observations.has(target)) {
            return;
        }
        observations.set(target, new ResizeObservation(target));
        this.controller_.addObserver(this);
        // Force the update of observations.
        this.controller_.refresh();
    };
    /**
     * Stops observing provided element.
     *
     * @param {Element} target - Element to stop observing.
     * @returns {void}
     */
    ResizeObserverSPI.prototype.unobserve = function (target) {
        if (!arguments.length) {
            throw new TypeError('1 argument required, but only 0 present.');
        }
        // Do nothing if current environment doesn't have the Element interface.
        if (typeof Element === 'undefined' || !(Element instanceof Object)) {
            return;
        }
        if (!(target instanceof getWindowOf(target).Element)) {
            throw new TypeError('parameter 1 is not of type "Element".');
        }
        var observations = this.observations_;
        // Do nothing if element is not being observed.
        if (!observations.has(target)) {
            return;
        }
        observations.delete(target);
        if (!observations.size) {
            this.controller_.removeObserver(this);
        }
    };
    /**
     * Stops observing all elements.
     *
     * @returns {void}
     */
    ResizeObserverSPI.prototype.disconnect = function () {
        this.clearActive();
        this.observations_.clear();
        this.controller_.removeObserver(this);
    };
    /**
     * Collects observation instances the associated element of which has changed
     * it's content rectangle.
     *
     * @returns {void}
     */
    ResizeObserverSPI.prototype.gatherActive = function () {
        var _this = this;
        this.clearActive();
        this.observations_.forEach(function (observation) {
            if (observation.isActive()) {
                _this.activeObservations_.push(observation);
            }
        });
    };
    /**
     * Invokes initial callback function with a list of ResizeObserverEntry
     * instances collected from active resize observations.
     *
     * @returns {void}
     */
    ResizeObserverSPI.prototype.broadcastActive = function () {
        // Do nothing if observer doesn't have active observations.
        if (!this.hasActive()) {
            return;
        }
        var ctx = this.callbackCtx_;
        // Create ResizeObserverEntry instance for every active observation.
        var entries = this.activeObservations_.map(function (observation) {
            return new ResizeObserverEntry(observation.target, observation.broadcastRect());
        });
        this.callback_.call(ctx, entries, ctx);
        this.clearActive();
    };
    /**
     * Clears the collection of active observations.
     *
     * @returns {void}
     */
    ResizeObserverSPI.prototype.clearActive = function () {
        this.activeObservations_.splice(0);
    };
    /**
     * Tells whether observer has active observations.
     *
     * @returns {boolean}
     */
    ResizeObserverSPI.prototype.hasActive = function () {
        return this.activeObservations_.length > 0;
    };
    return ResizeObserverSPI;
}());

// Registry of internal observers. If WeakMap is not available use current shim
// for the Map collection as it has all required methods and because WeakMap
// can't be fully polyfilled anyway.
var observers = typeof WeakMap !== 'undefined' ? new WeakMap() : new MapShim();
/**
 * ResizeObserver API. Encapsulates the ResizeObserver SPI implementation
 * exposing only those methods and properties that are defined in the spec.
 */
var ResizeObserver = /** @class */ (function () {
    /**
     * Creates a new instance of ResizeObserver.
     *
     * @param {ResizeObserverCallback} callback - Callback that is invoked when
     *      dimensions of the observed elements change.
     */
    function ResizeObserver(callback) {
        if (!(this instanceof ResizeObserver)) {
            throw new TypeError('Cannot call a class as a function.');
        }
        if (!arguments.length) {
            throw new TypeError('1 argument required, but only 0 present.');
        }
        var controller = ResizeObserverController.getInstance();
        var observer = new ResizeObserverSPI(callback, controller, this);
        observers.set(this, observer);
    }
    return ResizeObserver;
}());
// Expose public methods of ResizeObserver.
[
    'observe',
    'unobserve',
    'disconnect'
].forEach(function (method) {
    ResizeObserver.prototype[method] = function () {
        var _a;
        return (_a = observers.get(this))[method].apply(_a, arguments);
    };
});

var index = (function () {
    // Export existing implementation if available.
    if (typeof global$1.ResizeObserver !== 'undefined') {
        return global$1.ResizeObserver;
    }
    return ResizeObserver;
})();

/* harmony default export */ __webpack_exports__["a"] = (index);

/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__("c8ba")))

/***/ }),

/***/ "8875":
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;// addapted from the document.currentScript polyfill by Adam Miller
// MIT license
// source: https://github.com/amiller-gh/currentScript-polyfill

// added support for Firefox https://bugzilla.mozilla.org/show_bug.cgi?id=1620505

(function (root, factory) {
  if (true) {
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
}(typeof self !== 'undefined' ? self : this, function () {
  function getCurrentScript () {
    var descriptor = Object.getOwnPropertyDescriptor(document, 'currentScript')
    // for chrome
    if (!descriptor && 'currentScript' in document && document.currentScript) {
      return document.currentScript
    }

    // for other browsers with native support for currentScript
    if (descriptor && descriptor.get !== getCurrentScript && document.currentScript) {
      return document.currentScript
    }
  
    // IE 8-10 support script readyState
    // IE 11+ & Firefox support stack trace
    try {
      throw new Error();
    }
    catch (err) {
      // Find the second match for the "at" string to get file src url from stack.
      var ieStackRegExp = /.*at [^(]*\((.*):(.+):(.+)\)$/ig,
        ffStackRegExp = /@([^@]*):(\d+):(\d+)\s*$/ig,
        stackDetails = ieStackRegExp.exec(err.stack) || ffStackRegExp.exec(err.stack),
        scriptLocation = (stackDetails && stackDetails[1]) || false,
        line = (stackDetails && stackDetails[2]) || false,
        currentLocation = document.location.href.replace(document.location.hash, ''),
        pageSource,
        inlineScriptSourceRegExp,
        inlineScriptSource,
        scripts = document.getElementsByTagName('script'); // Live NodeList collection
  
      if (scriptLocation === currentLocation) {
        pageSource = document.documentElement.outerHTML;
        inlineScriptSourceRegExp = new RegExp('(?:[^\\n]+?\\n){0,' + (line - 2) + '}[^<]*<script>([\\d\\D]*?)<\\/script>[\\d\\D]*', 'i');
        inlineScriptSource = pageSource.replace(inlineScriptSourceRegExp, '$1').trim();
      }
  
      for (var i = 0; i < scripts.length; i++) {
        // If ready state is interactive, return the script tag
        if (scripts[i].readyState === 'interactive') {
          return scripts[i];
        }
  
        // If src matches, return the script tag
        if (scripts[i].src === scriptLocation) {
          return scripts[i];
        }
  
        // If inline source matches, return the script tag
        if (
          scriptLocation === currentLocation &&
          scripts[i].innerHTML &&
          scripts[i].innerHTML.trim() === inlineScriptSource
        ) {
          return scripts[i];
        }
      }
  
      // If no match, return null
      return null;
    }
  };

  return getCurrentScript
}));


/***/ }),

/***/ "8bbf":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__8bbf__;

/***/ }),

/***/ "a31d":
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = getTimezoneOffsetInMilliseconds;

/**
 * Google Chrome as of 67.0.3396.87 introduced timezones with offset that includes seconds.
 * They usually appear for dates that denote time before the timezones were introduced
 * (e.g. for 'Europe/Prague' timezone the offset is GMT+00:57:44 before 1 October 1891
 * and GMT+01:00:00 after that date)
 *
 * Date#getTimezoneOffset returns the offset in minutes and would return 57 for the example above,
 * which would lead to incorrect calculations.
 *
 * This function returns the timezone offset in milliseconds that takes seconds in account.
 */
function getTimezoneOffsetInMilliseconds(date) {
  var utcDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds()));
  utcDate.setUTCFullYear(date.getFullYear());
  return date.getTime() - utcDate.getTime();
}

module.exports = exports.default;

/***/ }),

/***/ "b86b":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var _node_modules_mini_css_extract_plugin_dist_loader_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_index_vue_vue_type_style_index_0_id_6478af76_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("cc27");
/* harmony import */ var _node_modules_mini_css_extract_plugin_dist_loader_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_index_vue_vue_type_style_index_0_id_6478af76_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_mini_css_extract_plugin_dist_loader_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_index_vue_vue_type_style_index_0_id_6478af76_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* unused harmony reexport * */


/***/ }),

/***/ "c8ba":
/***/ (function(module, exports) {

var g;

// This works in non-strict mode
g = (function() {
	return this;
})();

try {
	// This works if eval is allowed (see CSP)
	g = g || new Function("return this")();
} catch (e) {
	// This works if the window reference is available
	if (typeof window === "object") g = window;
}

// g can still be undefined, but nothing to do about it...
// We return undefined, instead of nothing here, so it's
// easier to handle this case. if(!global) { ...}

module.exports = g;


/***/ }),

/***/ "cc27":
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "fb15":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/setPublicPath.js
// This file is imported into lib/wc client bundles.

if (typeof window !== 'undefined') {
  var currentScript = window.document.currentScript
  if (true) {
    var getCurrentScript = __webpack_require__("8875")
    currentScript = getCurrentScript()

    // for backward compatibility, because previously we directly included the polyfill
    if (!('currentScript' in document)) {
      Object.defineProperty(document, 'currentScript', { get: getCurrentScript })
    }
  }

  var src = currentScript && currentScript.src.match(/(.+\/)[^/]+\.js(\?.*)?$/)
  if (src) {
    __webpack_require__.p = src[1] // eslint-disable-line
  }
}

// Indicate to webpack that this file can be concatenated
/* harmony default export */ var setPublicPath = (null);

// EXTERNAL MODULE: external {"commonjs":"vue","commonjs2":"vue","root":"Vue"}
var external_commonjs_vue_commonjs2_vue_root_Vue_ = __webpack_require__("8bbf");

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/li-button/src/index.vue?vue&type=template&id=6478af76&scoped=true


const _withScopeId = n => (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["pushScopeId"])("data-v-6478af76"),n=n(),Object(external_commonjs_vue_commonjs2_vue_root_Vue_["popScopeId"])(),n)
const _hoisted_1 = { class: "index" }
const _hoisted_2 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Default")
const _hoisted_3 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Primary")
const _hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Success")
const _hoisted_5 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Info")
const _hoisted_6 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Warning")
const _hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Danger")
const _hoisted_8 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("中文")

function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_button = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-button")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, { class: "box" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default", {}, undefined, true)
      ]),
      _: 3
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, null, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        _hoisted_2
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, { type: "primary" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        _hoisted_3
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, { type: "success" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        _hoisted_4
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, { type: "info" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        _hoisted_5
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, { type: "warning" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        _hoisted_6
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, { type: "danger" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        _hoisted_7
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, null, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        _hoisted_8
      ]),
      _: 1
    })
  ]))
}
// CONCATENATED MODULE: ./packages/li-button/src/index.vue?vue&type=template&id=6478af76&scoped=true

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/li-button/src/index.vue?vue&type=script&lang=js

/**
 * Created by lin on 2022/2/25/025.
 */
/* harmony default export */ var srcvue_type_script_lang_js = ({
    name: 'LiButton',
    //组件
    components: {},
    //传参数
    props: [],
    //实体变量
    data() {
        return {}
    },
    //计算
    computed: {},
    //监听
    watch: {},
    //初始化
    created() {
    },
    //加载完成
    mounted() {
    },
    //方法
    methods: {},
});

// CONCATENATED MODULE: ./packages/li-button/src/index.vue?vue&type=script&lang=js
 
// EXTERNAL MODULE: ./packages/li-button/src/index.vue?vue&type=style&index=0&id=6478af76&lang=scss&scoped=true
var srcvue_type_style_index_0_id_6478af76_lang_scss_scoped_true = __webpack_require__("b86b");

// EXTERNAL MODULE: ./node_modules/vue-loader-v16/dist/exportHelper.js
var exportHelper = __webpack_require__("6b0d");
var exportHelper_default = /*#__PURE__*/__webpack_require__.n(exportHelper);

// CONCATENATED MODULE: ./packages/li-button/src/index.vue







const __exports__ = /*#__PURE__*/exportHelper_default()(srcvue_type_script_lang_js, [['render',render],['__scopeId',"data-v-6478af76"]])

/* harmony default export */ var li_button_src = (__exports__);
// CONCATENATED MODULE: ./packages/li-button/index.js


/* istanbul ignore next */
li_button_src.install = function(Vue) {
  Vue.component(li_button_src.name, li_button_src);
};

/* harmony default export */ var li_button = (li_button_src);

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/table/src/main.vue?vue&type=template&id=42a7855a


const mainvue_type_template_id_42a7855a_hoisted_1 = { class: "ir-table" }
const mainvue_type_template_id_42a7855a_hoisted_2 = { class: "ir-table__wrapper" }
const mainvue_type_template_id_42a7855a_hoisted_3 = ["title"]
const mainvue_type_template_id_42a7855a_hoisted_4 = ["title"]
const mainvue_type_template_id_42a7855a_hoisted_5 = { class: "clamp-style" }

function mainvue_type_template_id_42a7855a_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", mainvue_type_template_id_42a7855a_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_42a7855a_hoisted_2, [
      (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($options.rowCount, (it, index) => {
        return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
          class: "ir-table__tr",
          key: index
        }, [
          (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($options.getRowData(index), (item, i) => {
            return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
              class: "ir-table__td",
              style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.tdStyleObj(index, item)),
              key: i
            }, [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
                class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-table__cell", `ir-table__cell${index}`])
              }, [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
                  style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.labelStyleObj(item)),
                  class: "ir-table__label"
                }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.label), 5),
                (!$options.isMultipleLine && item.slot != true)
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
                      key: 0,
                      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.valueStyleObj(item)),
                      class: "ir-table__value ellipsis-style",
                      title: $props.data[item.prop]
                    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.data[item.prop]), 13, mainvue_type_template_id_42a7855a_hoisted_3))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                ($options.isMultipleLine && item.slot != true)
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
                      key: 1,
                      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.valueStyleObj(item)),
                      class: "ir-table__value",
                      title: $props.data[item.prop]
                    }, [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", mainvue_type_template_id_42a7855a_hoisted_5, [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
                          style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.valueLineClamp())
                        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.data[item.prop]), 5)
                      ])
                    ], 12, mainvue_type_template_id_42a7855a_hoisted_4))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                (item.slot)
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
                      key: 2,
                      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.valueStyleObj(item)),
                      class: "ir-table__value"
                    }, [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, item.prop, {}, () => [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.data[item.prop]), 1)
                      ])
                    ], 4))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
              ], 2)
            ], 4))
          }), 128))
        ]))
      }), 128))
    ])
  ]))
}
// CONCATENATED MODULE: ./packages/table/src/main.vue?vue&type=template&id=42a7855a

// CONCATENATED MODULE: ./src/locale/lang/zh-CN.js
/* harmony default export */ var zh_CN = ({
  el: {
    colorpicker: {
      confirm: '确定',
      clear: '清空'
    },
    datepicker: {
      now: '此刻',
      today: '今天',
      cancel: '取消',
      clear: '清空',
      confirm: '确定',
      selectDate: '选择日期',
      selectTime: '选择时间',
      startDate: '开始日期',
      startTime: '开始时间',
      endDate: '结束日期',
      endTime: '结束时间',
      prevYear: '前一年',
      nextYear: '后一年',
      prevMonth: '上个月',
      nextMonth: '下个月',
      year: '年',
      month1: '1 月',
      month2: '2 月',
      month3: '3 月',
      month4: '4 月',
      month5: '5 月',
      month6: '6 月',
      month7: '7 月',
      month8: '8 月',
      month9: '9 月',
      month10: '10 月',
      month11: '11 月',
      month12: '12 月',
      // week: '周次',
      weeks: {
        sun: '日',
        mon: '一',
        tue: '二',
        wed: '三',
        thu: '四',
        fri: '五',
        sat: '六'
      },
      months: {
        jan: '一月',
        feb: '二月',
        mar: '三月',
        apr: '四月',
        may: '五月',
        jun: '六月',
        jul: '七月',
        aug: '八月',
        sep: '九月',
        oct: '十月',
        nov: '十一月',
        dec: '十二月'
      }
    },
    select: {
      loading: '加载中',
      noMatch: '无匹配数据',
      noData: '无数据',
      placeholder: '请选择'
    },
    cascader: {
      noMatch: '无匹配数据',
      loading: '加载中',
      placeholder: '请选择',
      noData: '暂无数据'
    },
    pagination: {
      goto: '前往',
      pagesize: '条/页',
      total: '共 {total} 条',
      pageClassifier: '页'
    },
    messagebox: {
      title: '提示',
      confirm: '确定',
      cancel: '取消',
      error: '输入的数据不合法!'
    },
    upload: {
      deleteTip: '按 delete 键可删除',
      delete: '删除',
      preview: '查看图片',
      continue: '继续上传'
    },
    table: {
      emptyText: '暂无数据',
      confirmFilter: '筛选',
      resetFilter: '重置',
      clearFilter: '全部',
      sumText: '合计'
    },
    tree: {
      emptyText: '暂无数据'
    },
    transfer: {
      noMatch: '无匹配数据',
      noData: '无数据',
      titles: ['列表 1', '列表 2'],
      filterPlaceholder: '请输入搜索内容',
      noCheckedFormat: '共 {total} 项',
      hasCheckedFormat: '已选 {checked}/{total} 项'
    },
    image: {
      error: '加载失败'
    },
    pageHeader: {
      title: '返回'
    }
  }
});

// EXTERNAL MODULE: ./node_modules/deepmerge/dist/cjs.js
var cjs = __webpack_require__("3c4e");
var cjs_default = /*#__PURE__*/__webpack_require__.n(cjs);

// CONCATENATED MODULE: ./src/utils/types.js
function isString(obj) {
  return Object.prototype.toString.call(obj) === '[object String]';
}

function isObject(obj) {
  return Object.prototype.toString.call(obj) === '[object Object]';
}

function isHtmlElement(node) {
  return node && node.nodeType === Node.ELEMENT_NODE;
}

const isFunction = (functionToCheck) => {
  var getType = {};
  return functionToCheck && getType.toString.call(functionToCheck) === '[object Function]';
};

const isUndefined = (val)=> {
  return val === void 0;
};

const isDefined = (val) => {
  return val !== undefined && val !== null;
};

// CONCATENATED MODULE: ./src/utils/util.js

const util_Vue = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createApp"])(undefined, undefined);

//import Vue from '../../examples/main.js';


const util_hasOwnProperty = Object.prototype.hasOwnProperty;

function noop() {}

function hasOwn(obj, key) {
  return util_hasOwnProperty.call(obj, key);
}

function extend(to, _from) {
  for (let key in _from) {
    to[key] = _from[key];
  }
  return to;
}

function toObject(arr) {
  var res = {};
  for (let i = 0; i < arr.length; i++) {
    if (arr[i]) {
      extend(res, arr[i]);
    }
  }
  return res;
}

const getValueByPath = function(object, prop) {
  prop = prop || '';
  const paths = prop.split('.');
  let current = object;
  let result = null;
  for (let i = 0, j = paths.length; i < j; i++) {
    const path = paths[i];
    if (!current) break;

    if (i === j - 1) {
      result = current[path];
      break;
    }
    current = current[path];
  }
  return result;
};

function getPropByPath(obj, path, strict) {
  let tempObj = obj;
  path = path.replace(/\[(\w+)\]/g, '.$1');
  path = path.replace(/^\./, '');

  let keyArr = path.split('.');
  let i = 0;
  for (let len = keyArr.length; i < len - 1; ++i) {
    if (!tempObj && !strict) break;
    let key = keyArr[i];
    if (key in tempObj) {
      tempObj = tempObj[key];
    } else {
      if (strict) {
        throw new Error('please transfer a valid prop path to form item!');
      }
      break;
    }
  }
  return {
    o: tempObj,
    k: keyArr[i],
    v: tempObj ? tempObj[keyArr[i]] : null
  };
}

const generateId = function() {
  return Math.floor(Math.random() * 10000);
};

const valueEquals = (a, b) => {
  // see: https://stackoverflow.com/questions/3115982/how-to-check-if-two-arrays-are-equal-with-javascript
  if (a === b) return true;
  if (!(a instanceof Array)) return false;
  if (!(b instanceof Array)) return false;
  if (a.length !== b.length) return false;
  for (let i = 0; i !== a.length; ++i) {
    if (a[i] !== b[i]) return false;
  }
  return true;
};

const escapeRegexpString = (value = '') => String(value).replace(/[|\\{}()[\]^$+*?.]/g, '\\$&');

// TODO: use native Array.find, Array.findIndex when IE support is dropped
const arrayFindIndex = function(arr, pred) {
  for (let i = 0; i !== arr.length; ++i) {
    if (pred(arr[i])) {
      return i;
    }
  }
  return -1;
};

const arrayFind = function(arr, pred) {
  const idx = arrayFindIndex(arr, pred);
  return idx !== -1 ? arr[idx] : undefined;
};

// coerce truthy value to array
const coerceTruthyValueToArray = function(val) {
  if (Array.isArray(val)) {
    return val;
  } else if (val) {
    return [val];
  } else {
    return [];
  }
};

const isIE = function() {
  return !util_Vue.config.globalProperties.$isServer && !isNaN(Number(document.documentMode));
};

const isEdge = function() {
  return !util_Vue.config.globalProperties.$isServer && navigator.userAgent.indexOf('Edge') > -1;
};

const autoprefixer = function(style) {
  if (typeof style !== 'object') return style;
  const rules = ['transform', 'transition', 'animation'];
  const prefixes = ['ms-', 'webkit-'];
  rules.forEach(rule => {
    const value = style[rule];
    if (rule && value) {
      prefixes.forEach(prefix => {
        style[prefix + rule] = value;
      });
    }
  });
  return style;
};

const kebabCase = function(str) {
  const hyphenateRE = /([^-])([A-Z])/g;
  return str
    .replace(hyphenateRE, '$1-$2')
    .replace(hyphenateRE, '$1-$2')
    .toLowerCase();
};

const capitalize = function(str) {
  if (!isString(str)) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const looseEqual = function(a, b) {
  const isObjectA = isObject(a);
  const isObjectB = isObject(b);
  if (isObjectA && isObjectB) {
    return JSON.stringify(a) === JSON.stringify(b);
  } else if (!isObjectA && !isObjectB) {
    return String(a) === String(b);
  } else {
    return false;
  }
};

const arrayEquals = function(arrayA, arrayB) {
  arrayA = arrayA || [];
  arrayB = arrayB || [];

  if (arrayA.length !== arrayB.length) {
    return false;
  }

  for (let i = 0; i < arrayA.length; i++) {
    if (!looseEqual(arrayA[i], arrayB[i])) {
      return false;
    }
  }

  return true;
};

const isEqual = function(value1, value2) {
  if (Array.isArray(value1) && Array.isArray(value2)) {
    return arrayEquals(value1, value2);
  }
  return looseEqual(value1, value2);
};

const isEmpty = function(val) {
  // null or undefined
  if (val == null) return true;

  if (typeof val === 'boolean') return false;

  if (typeof val === 'number') return !val;

  if (val instanceof Error) return val.message === '';

  switch (Object.prototype.toString.call(val)) {
    // String or Array
    case '[object String]':
    case '[object Array]':
      return !val.length;

    // Map or Set or File
    case '[object File]':
    case '[object Map]':
    case '[object Set]': {
      return !val.size;
    }
    // Plain Object
    case '[object Object]': {
      return !Object.keys(val).length;
    }
  }

  return false;
};

// CONCATENATED MODULE: ./src/locale/format.js


const RE_NARGS = /(%|)\{([0-9a-zA-Z_]+)\}/g;
/**
 *  String format template
 *  - Inspired:
 *    https://github.com/Matt-Esch/string-template/index.js
 */
// eslint-disable-next-line no-unused-vars
/* harmony default export */ var format = (function(Vue) {

  /**
   * template
   *
   * @param {String} string
   * @param {Array} ...args
   * @return {String}
   */

  function template(string, ...args) {
    if (args.length === 1 && typeof args[0] === 'object') {
      args = args[0];
    }

    if (!args || !args.hasOwnProperty) {
      args = {};
    }

    return string.replace(RE_NARGS, (match, prefix, i, index) => {
      let result;

      if (string[index - 1] === '{' &&
        string[index + match.length] === '}') {
        return i;
      } else {
        result = hasOwn(args, i) ? args[i] : null;
        if (result === null || result === undefined) {
          return '';
        }

        return result;
      }
    });
  }

  return template;
});

// CONCATENATED MODULE: ./src/locale/index.js


const locale_Vue = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createApp"])(undefined, undefined);



const locale_format = format(locale_Vue);
let lang = zh_CN;
let merged = false;
let i18nHandler = function() {
  const vuei18n = Object.getPrototypeOf(this || locale_Vue).$t;
  if (typeof vuei18n === 'function' && !!locale_Vue.locale) {
    if (!merged) {
      merged = true;
      locale_Vue.locale(
        locale_Vue.config.lang,
        cjs_default()(lang, locale_Vue.locale(locale_Vue.config.lang) || {}, { clone: true })
      );
    }
    return vuei18n.apply(this, arguments);
  }
};

const locale_t = function(path, options) {
  let value = i18nHandler.apply(this, arguments);
  if (value !== null && value !== undefined) return value;

  const array = path.split('.');
  let current = lang;

  for (let i = 0, j = array.length; i < j; i++) {
    const property = array[i];
    value = current[property];
    if (i === j - 1) return locale_format(value, options);
    if (!value) return '';
    current = value;
  }
  return '';
};

const use = function(l) {
  lang = l || lang;
};

const i18n = function(fn) {
  i18nHandler = fn || i18nHandler;
};

/* harmony default export */ var src_locale = ({ use, t: locale_t, i18n });

// CONCATENATED MODULE: ./src/mixins/locale.js


/* harmony default export */ var mixins_locale = ({
  methods: {
    t(...args) {
      return locale_t.apply(this, args);
    }
  }
});

// CONCATENATED MODULE: ./src/mixins/migrating.js

/**
 * Show migrating guide in browser console.
 *
 * Usage:
 * import Migrating from 'ir-component-ui/src/mixins/migrating';
 *
 * mixins: [Migrating]
 *
 * add getMigratingConfig method for your component.
 *  getMigratingConfig() {
 *    return {
 *      props: {
 *        'allow-no-selection': 'allow-no-selection is removed.',
 *        'selection-mode': 'selection-mode is removed.'
 *      },
 *      events: {
 *        selectionchange: 'selectionchange is renamed to selection-change.'
 *      }
 *    };
 *  },
 */
/* harmony default export */ var migrating = ({
  mounted() {
    if (true) return;
    if (!this.$vnode) return;
    const { props = {}, events = {} } = this.getMigratingConfig();
    const { data, componentOptions } = this.$vnode;
    const definedProps = data.attrs || {};
    const definedEvents = componentOptions.listeners || {};

    for (let propName in definedProps) {
      propName = kebabCase(propName); // compatible with camel case
      if (props[propName]) {
        console.warn(`[Element Migrating][${this.$options.name}][Attribute]: ${props[propName]}`);
      }
    }

    for (let eventName in definedEvents) {
      eventName = kebabCase(eventName); // compatible with camel case
      if (events[eventName]) {
        console.warn(`[Element Migrating][${this.$options.name}][Event]: ${events[eventName]}`);
      }
    }
  },
  methods: {
    getMigratingConfig() {
      return {
        props: {},
        events: {}
      };
    }
  }
});

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/table/src/main.vue?vue&type=script&lang=js




/* harmony default export */ var mainvue_type_script_lang_js = ({
    name: "IrTable",
    mixins: [mixins_locale, migrating],
    data() {
        return {
            tableOption: {
                // column: 2,
                labelWidth: "150px",
                rowHeight: "48px",
                lineClamp: 2,
                multipleLine: false
            }
        };
    },

    props: {
        option: {
            type: Object,
            default() {
                return {};
            }
        },
        data: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    computed: {
        isMultipleLine() {
            return this.tableOption.multipleLine;
        },
        rowCount: function () {
            return 1;
            //   return new Array(
            //     Math.ceil(this.tableOption.config.length / this.tableOption.column)
            //   ).fill(0);
        },
        rowHeight: function () {
            return this.tableOption.rowHeight;
        },
        // labelColumn: function() {
        //   return this.tableOption.column;
        // },
        labelWidth: function () {
            return this.tableOption.labelWidth;
        }
    },
    created() {
        this.tableOption = Object.assign({}, this.tableOption, this.option);
    },
    mounted() {
    },
    methods: {
        // eslint-disable-next-line no-unused-vars
        getRowData(i) {
            //   let min = i * this.tableOption.column,
            // max = (i + 1) * this.tableOption.column;
            // eslint-disable-next-line no-unused-vars
            if (this.tableOption&&this.tableOption.config){
                // eslint-disable-next-line no-unused-vars
                return this.tableOption.config.filter((element, index) => {
                    // if (min <= index && index < max) {
                    return element;
                    // }
                });
            }
        },
        tdStyleObj(index, item) {
            if (item.width) {
                return {
                    width: item.width,
                    'height': item.slot ? item.height : `${this.rowHeight}`
                };
            } else {
                return {
                    width: "100%",
                    //   width:
                    //     this.getRowData(index).length >= this.labelColumn
                    //       ? `${100 / this.labelColumn}%`
                    //       : `100%`,
                    'height': `${this.rowHeight}`
                };
            }
        },
        labelStyleObj(item) {
            return {
                width: `calc(${this.labelWidth})`,
                'height': item.slot ? item.height : `${this.rowHeight}`,
                "line-height": item.slot ? item.height : `${this.rowHeight}`
            };
        },
        valueStyleObj(item) {
            return {
                width: `calc(100% - ${this.labelWidth})`,
                'height': item.slot ? item.height : `${this.rowHeight}`,
                "line-height": item.slot ? `unset` : `${this.rowHeight}`,
                display: this.isMultipleLine ? "table" : "inline-block",
                overflow: item.overflow ? item.overflow : "hidden"
            };
        },
        valueLineClamp() {
            return this.tableOption.lineClamp != 0
                ? {
                    "-webkit-line-clamp": this.tableOption.lineClamp
                }
                : {};
        }
    }
});

// CONCATENATED MODULE: ./packages/table/src/main.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/table/src/main.vue





const main_exports_ = /*#__PURE__*/exportHelper_default()(mainvue_type_script_lang_js, [['render',mainvue_type_template_id_42a7855a_render]])

/* harmony default export */ var main = (main_exports_);
// CONCATENATED MODULE: ./packages/table/index.js


/* istanbul ignore next */
main.install = function(Vue) {
  Vue.component(main.name, main);
};

/* harmony default export */ var table = (main);

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/main.vue?vue&type=template&id=d58854d4


const mainvue_type_template_id_d58854d4_hoisted_1 = ["onClick"]
const mainvue_type_template_id_d58854d4_hoisted_2 = {
  key: 1,
  style: {"text-decoration":"none"}
}
const mainvue_type_template_id_d58854d4_hoisted_3 = { class: "header-before" }
const mainvue_type_template_id_d58854d4_hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "header-before-img" }, null, -1)
const mainvue_type_template_id_d58854d4_hoisted_5 = { class: "header-bread-title" }
const mainvue_type_template_id_d58854d4_hoisted_6 = ["onClick"]
const mainvue_type_template_id_d58854d4_hoisted_7 = {
  key: 1,
  style: {"text-decoration":"none"}
}
const mainvue_type_template_id_d58854d4_hoisted_8 = { class: "ir-main-div" }

function mainvue_type_template_id_d58854d4_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_breadcrumb_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-breadcrumb-item")
  const _component_el_breadcrumb = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-breadcrumb")
  const _component_top = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("top")
  const _component_sidebar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebar")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-theme",  [$data.isCollapse?'ir--collapse':'',$data.chooseTheme[$props.themeOption.className]] ])
  }, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-header", {'ir-theme__hide':$props.onlyShowMainArea}])
    }, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_top, {
        isCollapse: $data.isCollapse,
        onChangeTheme: $options.changeTheme,
        chooseTheme: $data.chooseTheme,
        themeOption: $props.themeOption,
        themeObj: $props.themeObj,
        screen: $data.screen,
        website: $props.website,
        allSystemList: $props.allSystemList,
        "system-name": $props.systemName,
        "show-change-system": $props.showChangeSystem
      }, {
        topLeft: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
          ($props.breadCrumb && $props.breadCrumb.length > 1)
            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_breadcrumb, {
                key: 0,
                class: "top-header-breadcrumb",
                "separator-class": "el-icon-arrow-right"
              }, {
                default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.breadCrumb, (bread, index) => {
                    return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_breadcrumb_item, { key: index }, {
                      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                        (bread.path)
                          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
                              key: 0,
                              style: {"text-decoration":"none"},
                              onClick: $event => ($options.breadMatch(bread))
                            }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(bread.name), 9, mainvue_type_template_id_d58854d4_hoisted_1))
                          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                        (!bread.path)
                          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", mainvue_type_template_id_d58854d4_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(bread.name), 1))
                          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
                      ]),
                      _: 2
                    }, 1024))
                  }), 128))
                ]),
                _: 1
              }))
            : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
        ]),
        topBar: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "topBarRight")
        ]),
        _: 3
      }, 8, ["isCollapse", "onChangeTheme", "chooseTheme", "themeOption", "themeObj", "screen", "website", "allSystemList", "system-name", "show-change-system"])
    ], 2),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-layout", {'ir-theme__hide':$props.onlyShowMainArea}])
    }, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-left", {'ir-theme__hide':$props.onlyShowMainArea}])
      }, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_sidebar, {
          onOpen: $options.open,
          website: $props.website,
          isCollapse: $data.isCollapse,
          screen: $data.screen,
          menu: $props.menu,
          nowTagValue: $props.nowTagValue,
          logoSrc: $props.logoSrc,
          uniqueOpened: $props.uniqueOpened,
          onSetCollapse: $options.setCollapse
        }, null, 8, ["onOpen", "website", "isCollapse", "screen", "menu", "nowTagValue", "logoSrc", "uniqueOpened", "onSetCollapse"])
      ], 2),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-main-header", {'ir-theme__hide':$props.onlyShowMainArea}])
      }, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_d58854d4_hoisted_3, [
          mainvue_type_template_id_d58854d4_hoisted_4,
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "title", {}, () => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", mainvue_type_template_id_d58854d4_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.title || $options.defaultTitle), 1)
          ])
        ]),
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_breadcrumb, { "separator-class": "el-icon-arrow-right" }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.breadCrumb, (bread, index) => {
              return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_breadcrumb_item, { key: index }, {
                default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  (bread.path)
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
                        key: 0,
                        style: {"text-decoration":"none"},
                        onClick: $event => ($options.breadMatch(bread))
                      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(bread.name), 9, mainvue_type_template_id_d58854d4_hoisted_6))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                  (!bread.path)
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", mainvue_type_template_id_d58854d4_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(bread.name), 1))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
                ]),
                _: 2
              }, 1024))
            }), 128))
          ]),
          _: 1
        })
      ], 2),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-main", {'ir-theme__hide':$props.onlyShowMainArea}]),
        style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({padding:$props.irMainPadding})
      }, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_d58854d4_hoisted_8, [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "main")
        ])
      ], 6)
    ], 2),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: "ir-shade",
      onClick: _cache[0] || (_cache[0] = (...args) => ($options.showCollapse && $options.showCollapse(...args)))
    })
  ], 2))
}
// CONCATENATED MODULE: ./packages/theme/src/main.vue?vue&type=template&id=d58854d4

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/top/index.vue?vue&type=template&id=3ae1d450


const topvue_type_template_id_3ae1d450_hoisted_1 = { class: "ir-top" }
const topvue_type_template_id_3ae1d450_hoisted_2 = { class: "top-bar__left" }
const topvue_type_template_id_3ae1d450_hoisted_3 = { class: "ir-breadcrumb" }
const topvue_type_template_id_3ae1d450_hoisted_4 = { class: "top-bar__right" }
const topvue_type_template_id_3ae1d450_hoisted_5 = { class: "top-bar__slot" }

function topvue_type_template_id_3ae1d450_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_top_system = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("top-system")
  const _component_top_setting = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("top-setting")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", topvue_type_template_id_3ae1d450_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", topvue_type_template_id_3ae1d450_hoisted_2, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", topvue_type_template_id_3ae1d450_hoisted_3, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
          class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["icon-navicon ir-breadcrumb_collapse", [{ 'ir-breadcrumb_collapse--right': $props.isCollapse }]]),
          onClick: _cache[0] || (_cache[0] = (...args) => ($options.setCollapse && $options.setCollapse(...args)))
        }, null, 2)
      ]),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "topLeft")
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", topvue_type_template_id_3ae1d450_hoisted_4, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", topvue_type_template_id_3ae1d450_hoisted_5, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "topBar")
      ]),
      ($props.showChangeSystem)
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_top_system, {
            key: 0,
            "all-system-list": $props.allSystemList,
            "system-name": $props.systemName,
            onChangeTheme: $options.changeTheme
          }, null, 8, ["all-system-list", "system-name", "onChangeTheme"]))
        : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_top_setting, {
        website: $props.website,
        themeObj: $props.themeObj,
        themeOption: $props.themeOption,
        chooseTheme: $props.chooseTheme,
        onChangeTheme: $options.changeTheme
      }, null, 8, ["website", "themeObj", "themeOption", "chooseTheme", "onChangeTheme"])
    ])
  ]))
}
// CONCATENATED MODULE: ./packages/theme/src/top/index.vue?vue&type=template&id=3ae1d450

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/top/top-setting.vue?vue&type=template&id=4f40a158


const top_settingvue_type_template_id_4f40a158_hoisted_1 = { class: "setting" }
const top_settingvue_type_template_id_4f40a158_hoisted_2 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "setting__header" }, "主题设置", -1)
const top_settingvue_type_template_id_4f40a158_hoisted_3 = { class: "setting__body setting__about" }
const top_settingvue_type_template_id_4f40a158_hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "setting__header" }, " 设置 ", -1)
const top_settingvue_type_template_id_4f40a158_hoisted_5 = { class: "setting__body setting__form theme-setting-wrap" }

function top_settingvue_type_template_id_4f40a158_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_radio = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-radio")
  const _component_el_radio_group = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-radio-group")
  const _component_el_scrollbar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-scrollbar")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", top_settingvue_type_template_id_4f40a158_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["setting__shade", { 'setting__shade--show': $data.isShade }]),
      onClick: _cache[0] || (_cache[0] = (...args) => ($options.close && $options.close(...args)))
    }, null, 2),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
      class: "el-icon-more setting__icon",
      onClick: _cache[1] || (_cache[1] = (...args) => ($options.open && $options.open(...args)))
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["setting__content", { 'setting__content--show': $data.box }])
    }, [
      top_settingvue_type_template_id_4f40a158_hoisted_2,
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_settingvue_type_template_id_4f40a158_hoisted_3, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, "当前系统：" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.indexTitle), 1)
      ]),
      top_settingvue_type_template_id_4f40a158_hoisted_4,
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_scrollbar, { style: {"height":"calc(100% - 180px)"} }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_settingvue_type_template_id_4f40a158_hoisted_5, [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_radio_group, {
              modelValue: $data.irTheme,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => (($data.irTheme) = $event)),
              onChange: _cache[3] || (_cache[3] = $event => ($options.switchTheme($data.irTheme)))
            }, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.themeObj, (item, k) => {
                  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", { key: k }, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_radio, {
                      label: item[$props.themeOption.className]
                    }, {
                      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$props.themeOption.name]), 1)
                      ]),
                      _: 2
                    }, 1032, ["label"])
                  ]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ]),
        _: 1
      })
    ], 2)
  ]))
}
// CONCATENATED MODULE: ./packages/theme/src/top/top-setting.vue?vue&type=template&id=4f40a158

// CONCATENATED MODULE: ./packages/theme/src/util/validate.js
/* eslint-disable eol-last */
/* eslint-disable eqeqeq */
/* eslint-disable no-mixed-spaces-and-tabs */
/**
 * 判断是否为空
 */
function validatenull(val) {
  if (typeof val === 'boolean') {
	  return false;
  }
  if (typeof val === 'number') {
	  return false;
  }
  if (val instanceof Array) {
	  if (val.length == 0) return true;
  } else if (val instanceof Object) {
	  if (JSON.stringify(val) === '{}') return true;
  } else {
	  if (val == 'null' || val == null || val == 'undefined' || val == undefined || val == '') return true;
	  return false;
  }
  return false;
}
// CONCATENATED MODULE: ./packages/theme/src/util/setting.js
/* eslint-disable eol-last */
/* eslint-disable semi */

const dicData = [{
  label: '开启',
  value: 'true'
}, {
  label: '关闭',
  value: 'false'
}]
const list = [{
  key: 'showTag',
  commit: 'SET_SHOWTAG'
}, {
  key: 'showTheme',
  commit: 'SET_SHOWTHEME'
}, {
  key: 'showColor',
  commit: 'SET_SHOWCOLOR'
}, {
  key: 'showLock',
  commit: 'SET_SHOWLOCK'
}, {
  key: 'showDebug',
  commit: 'SET_SHOWDEBUG'
}, {
  key: 'showFullScren',
  commit: 'SET_SHOWFULLSCREN'
}, {
  key: 'showCollapse',
  commit: 'SET_SHOWCOLLAPSE'
}, {
  key: 'showSearch',
  commit: 'SET_SHOWSEARCH'
}, {
  key: 'showMenu',
  commit: 'SET_SHOWMENU'
}]
const setting_option = (safe) => {
  const _safe = safe;
  return {
    submitBtn: false,
    column: [{
      label: '标签',
      prop: 'showTag',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '日志',
      prop: 'showDebug',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '主题',
      prop: 'showTheme',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '主题色',
      prop: 'showColor',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '全屏',
      prop: 'showFullScren',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '锁屏',
      prop: 'showLock',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '搜索',
      prop: 'showSearch',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '缩放',
      prop: 'showCollapse',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '顶部菜单',
      prop: 'showMenu',
      type: 'switch',
      span: 24,
      dicData: dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }]
  }
}
const themeObj = [
  { name: '深海蓝（默认）', className: 'irThemeDefault' },
  { name: '天青蓝', className: 'irThemePlain' },
  { name: '极光蓝', className: 'irThemeLighterBlue' },
  { name: '紫罗兰', className: 'irThemeLinearGradient'}
];
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/top/top-setting.vue?vue&type=script&lang=js



/* harmony default export */ var top_settingvue_type_script_lang_js = ({
	data() {
		return {
			box: false,
			form: {},
			list: list,
			option: setting_option(this),
			isShade: false,
			irTheme:this.chooseTheme[this.themeOption.className],
			beforTheme:this.chooseTheme[this.themeOption.className],
		};
	},
	props: {
		website: {
			type: Object,
			default() {
				return {
					indexTitle: "政务监管管理系统",
					logo: "政",
					//配置菜单的属性
					menu: {
						props: {
							label: "label",
							path: "path",
							icon: "icon",
							children: "children"
						}
					}
				};
			}
		},
		chooseTheme: {
			type: Object,
		},
		themeObj: {
			type: Array,
			default(){
				return []
			}
		},
		themeOption:{
			type:Object
		}
	},
	computed: {},
	created() {
		this.init();
	},
	watch:{
		chooseTheme(newVal){
			this.irTheme=newVal[this.themeOption.className];
			this.beforTheme=newVal[this.themeOption.className];
			this.setTheme();
		}
	},
	mounted(){
		this.setTheme();
	},
	methods: {
		setTheme(){
			let ele = document.querySelector('.ir-theme');
			ele.classList.remove(this.beforTheme);
			ele.classList.add(this.chooseTheme[this.themeOption.className]);
		},
		switchTheme(theme) {
			let obj = {};
			for(let item of this.themeObj){
				if(item[this.themeOption.className] == theme){
					obj=item;
					break;
				}
			}
			let ele = document.querySelector('.ir-theme');
			ele.classList.remove(this.beforTheme);
			ele.classList.add(theme);
			this.beforTheme=theme;
			//通知父级发生主题改变
			this.$emit('changeTheme',obj);
		},
		close() {
			this.box = false;
			this.isShade = false;
		},
		set(key) {
            // eslint-disable-next-line no-unused-vars
			const ele = this.find(key);
			// this.$store.commit(ele.commit, eval(this.form[ele.key]));
		},
		find(key) {
			return this.list.filter(ele => ele.key === key)[0];
		},
		init() {
			this.list.forEach(ele => {
				this.form[ele.key] = validatenull(this[ele.key])
					? "true"
					: this[ele.key] + "";
				this.set(ele.key);
			});
		},
		open() {
			if(this.isIe() ==-1 || this.isIe() =='edge'){
				this.box = true;
				this.isShade = true;
			}else{
				this.$message.info('当前功能不支持ie浏览器')
			}
		},
		isIe(){
            var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串  
            var isIE = userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1; //判断是否IE<11浏览器  
            var isEdge = userAgent.indexOf("Edge") > -1 && !isIE; //判断是否IE的Edge浏览器  
            var isIE11 = userAgent.indexOf('Trident') > -1 && userAgent.indexOf("rv:11.0") > -1;
            if(isIE) {
                var reIE = new RegExp("MSIE (\\d+\\.\\d+);");
                reIE.test(userAgent);
                var fIEVersion = parseFloat(RegExp["$1"]);
                if(fIEVersion == 7) {
                    return 7;
                } else if(fIEVersion == 8) {
                    return 8;
                } else if(fIEVersion == 9) {
                    return 9;
                } else if(fIEVersion == 10) {
                    return 10;
                } else {
                    return 6;//IE版本<=7
                }   

            } else if(isEdge) {
                return 'edge';//edge
            } else if(isIE11) {
                return 11; //IE11  
            }else{
                return -1;//不是ie浏览器
            }

		}
	}
});

// CONCATENATED MODULE: ./packages/theme/src/top/top-setting.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme/src/top/top-setting.vue





const top_setting_exports_ = /*#__PURE__*/exportHelper_default()(top_settingvue_type_script_lang_js, [['render',top_settingvue_type_template_id_4f40a158_render]])

/* harmony default export */ var top_setting = (top_setting_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/top/top-system.vue?vue&type=template&id=aa819cda


const top_systemvue_type_template_id_aa819cda_hoisted_1 = { class: "setting" }
const top_systemvue_type_template_id_aa819cda_hoisted_2 = { class: "systemStyle" }
const top_systemvue_type_template_id_aa819cda_hoisted_3 = { class: "classifyStyle" }
const top_systemvue_type_template_id_aa819cda_hoisted_4 = ["onClick"]
const top_systemvue_type_template_id_aa819cda_hoisted_5 = { class: "systemNameStyle" }
const top_systemvue_type_template_id_aa819cda_hoisted_6 = ["src"]
const top_systemvue_type_template_id_aa819cda_hoisted_7 = { style: {"position":"relative","top":"5px","left":"5px"} }

function top_systemvue_type_template_id_aa819cda_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_col = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-col")
  const _component_el_row = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-row")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", top_systemvue_type_template_id_aa819cda_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["setting__shade", { 'setting__shade--show': $data.isShade }]),
      onClick: _cache[0] || (_cache[0] = (...args) => ($options.close && $options.close(...args)))
    }, null, 2),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      style: {"color":"white","font-size":"14px","position":"relative","top":"5px"},
      onClick: _cache[1] || (_cache[1] = (...args) => ($options.open && $options.open(...args)))
    }, "系统切换"),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["setting__content", { 'setting__content--show': $data.box }])
    }, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_systemvue_type_template_id_aa819cda_hoisted_2, [
        (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.allSystemList, (item, index) => {
          return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", { key: index }, [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", top_systemvue_type_template_id_aa819cda_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.appGroupName), 1),
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_row, null, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(item.appInfoList, (obj, i) => {
                  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_col, {
                    span: 24,
                    key: i
                  }, {
                    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
                        class: "childDivStyle",
                        onClick: $event => ($options.changeSystem(obj))
                      }, [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", top_systemvue_type_template_id_aa819cda_hoisted_5, [
                          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("img", {
                            src: obj.appLogo,
                            height: "40px",
                            width: "40px",
                            align: "middle"
                          }, null, 8, top_systemvue_type_template_id_aa819cda_hoisted_6),
                          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", top_systemvue_type_template_id_aa819cda_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(obj.name), 1)
                        ])
                      ], 8, top_systemvue_type_template_id_aa819cda_hoisted_4)
                    ]),
                    _: 2
                  }, 1024))
                }), 128))
              ]),
              _: 2
            }, 1024)
          ]))
        }), 128))
      ])
    ], 2)
  ]))
}
// CONCATENATED MODULE: ./packages/theme/src/top/top-system.vue?vue&type=template&id=aa819cda

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/top/top-system.vue?vue&type=script&lang=js

/* harmony default export */ var top_systemvue_type_script_lang_js = ({
    data() {
        return {
            box: false,
            isShade: false,
        };
    },
    props: {
        allSystemList: {
            type: Array,
            default: function () {
                return []
            }
        },
        systemName: {
            type: String,
            default: ''
        }
    },
    computed: {},
    created() {
    },
    watch: {},
    mounted() {
    },
    methods: {
        close() {
            this.box = false;
            this.isShade = false;
        },
        open() {
            if (this.isIe() == -1 || this.isIe() == 'edge') {
                this.box = true;
                this.isShade = true;
            } else {
                this.$message.info('当前功能不支持ie浏览器')
            }
        },
        isIe() {
            var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串  
            var isIE = userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1; //判断是否IE<11浏览器  
            var isEdge = userAgent.indexOf("Edge") > -1 && !isIE; //判断是否IE的Edge浏览器  
            var isIE11 = userAgent.indexOf('Trident') > -1 && userAgent.indexOf("rv:11.0") > -1;
            if (isIE) {
                var reIE = new RegExp("MSIE (\\d+\\.\\d+);");
                reIE.test(userAgent);
                var fIEVersion = parseFloat(RegExp["$1"]);
                if (fIEVersion == 7) {
                    return 7;
                } else if (fIEVersion == 8) {
                    return 8;
                } else if (fIEVersion == 9) {
                    return 9;
                } else if (fIEVersion == 10) {
                    return 10;
                } else {
                    return 6;//IE版本<=7
                }

            } else if (isEdge) {
                return 'edge';//edge
            } else if (isIE11) {
                return 11; //IE11  
            } else {
                return -1;//不是ie浏览器
            }

        },
        changeSystem(item) {
            let url = this.adjustUrl(item)
            // console.log('url=================>>>',url)
            if (url) {
                window.location.href = url;
            }

        },
        adjustUrl(app) {
            // console.log('host================>>>>>>',host)
            let host = window.location.hostname;
            let rules, rule;
            let env;
            if (app.multiEnvironmentList.length === 0) return
            for (let i = 0; i < app.multiEnvironmentList.length; i++) {
                env = app.multiEnvironmentList[i];
                rules = env.rule.split(",").filter(v => v !== "");
                for (let j = 0; j < rules.length; j++) {
                    rule = rules[j];
                    if (/^\*$/.test(rule)) { // 全匹配 e.g *
                        return env.login;
                    } else if (/^\*.+\*$/.test(rule)) { // 两边匹配 e.g *.12.*
                        if (host.indexOf(rule.slice(1, rule.length - 1) !== -1)) {
                            return env.login;
                        }
                    } else if (/^\*/.test(rule)) { // 向前匹配 e.g *.12
                        if (host.endsWith(rule.slice(1))) {
                            return env.login;
                        }
                    } else if (/\*$/.test(rule)) { // 向后匹配 e.g 12.*
                        if (host.startsWith(rule.slice(0, rule.length - 1))) {
                            return env.login;
                        }
                    }
                }
            }
        }

    }
});

// CONCATENATED MODULE: ./packages/theme/src/top/top-system.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme/src/top/top-system.vue





const top_system_exports_ = /*#__PURE__*/exportHelper_default()(top_systemvue_type_script_lang_js, [['render',top_systemvue_type_template_id_aa819cda_render]])

/* harmony default export */ var top_system = (top_system_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/top/index.vue?vue&type=script&lang=js




/* harmony default export */ var topvue_type_script_lang_js = ({
  name: "top",
  data() {
    return {};
  },
  filters: {},
  components: {
    topSetting: top_setting,topSystem: top_system
  },
  props: {
    isCollapse: {
      type: Boolean,
      default: false
    },
    screen: {
      type: Number,
      default: 2
    },
    website: {
      type: Object,
      default() {
        return {
          indexTitle: "政务监管管理系统",
          logo: "政",
          //配置菜单的属性
          menu: {
            props: {
              label: "label",
              path: "path",
              icon: "icon",
              children: "children"
            }
          }
        };
      }
    },
    themeObj: {
      type: Array,
      default() {
        return [];
      }
    },
    chooseTheme: {
      type: Object
    },
    themeOption: {
      type: Object
    },
    allSystemList:{
      type:Array,
      default:function () {
        return []
      }
    },
    systemName:{
      type:String,
      default:''
    },
    showChangeSystem:{
      type:Boolean,
      default:false
    }
  },
  created() {},
  mounted() {},
  methods: {
    setCollapse() {
      this.$parent.showCollapse();
    },
    //通知父级主题改变
    changeTheme(obj) {
      this.$emit("changeTheme", obj);
    }
  }
});

// CONCATENATED MODULE: ./packages/theme/src/top/index.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme/src/top/index.vue





const top_exports_ = /*#__PURE__*/exportHelper_default()(topvue_type_script_lang_js, [['render',topvue_type_template_id_3ae1d450_render]])

/* harmony default export */ var src_top = (top_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/sidebar/index.vue?vue&type=template&id=6a20d84e


const sidebarvue_type_template_id_6a20d84e_hoisted_1 = { class: "ir-sidebar" }

function sidebarvue_type_template_id_6a20d84e_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_logo = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("logo")
  const _component_sidebar_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebar-item")
  const _component_el_menu = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-menu")
  const _component_el_scrollbar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-scrollbar")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", sidebarvue_type_template_id_6a20d84e_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_logo, {
      website: $props.website,
      logoSrc: $props.logoSrc,
      keyCollapse: $data.keyCollapse
    }, null, 8, ["website", "logoSrc", "keyCollapse"]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_scrollbar, {
      style: {"height":"100%"},
      class: "ir-menu-sidebar-container"
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_menu, {
          "unique-opened": $props.uniqueOpened,
          "default-active": $props.nowTagValue,
          mode: "vertical",
          "show-timeout": 200,
          collapse: $data.keyCollapse
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_sidebar_item, {
              onSetCollapse: $options.setCollapse,
              menu: $props.menu,
              first: "",
              onOpen: $options.open,
              screen: $props.screen,
              props: $props.website.menu.props,
              collapse: $data.keyCollapse
            }, null, 8, ["onSetCollapse", "menu", "onOpen", "screen", "props", "collapse"])
          ]),
          _: 1
        }, 8, ["unique-opened", "default-active", "collapse"])
      ]),
      _: 1
    })
  ]))
}
// CONCATENATED MODULE: ./packages/theme/src/sidebar/index.vue?vue&type=template&id=6a20d84e

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/logo.vue?vue&type=template&id=1eec78dc


const logovue_type_template_id_1eec78dc_hoisted_1 = { class: "ir-logo" }
const logovue_type_template_id_1eec78dc_hoisted_2 = { class: "ir-logo_img" }
const logovue_type_template_id_1eec78dc_hoisted_3 = ["src"]
const logovue_type_template_id_1eec78dc_hoisted_4 = {
  class: "ir-logo_subtitle",
  key: "0"
}
const logovue_type_template_id_1eec78dc_hoisted_5 = {
  class: "ir-logo_title",
  key: "1"
}

function logovue_type_template_id_1eec78dc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", logovue_type_template_id_1eec78dc_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", logovue_type_template_id_1eec78dc_hoisted_2, [
      ($props.logoSrc)
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
            key: 0,
            class: "ir-logo-img-img",
            src: $props.logoSrc,
            alt: "",
            width: "25",
            height: "25"
          }, null, 8, logovue_type_template_id_1eec78dc_hoisted_3))
        : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Transition"], { name: "fade" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        ($props.keyCollapse)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", logovue_type_template_id_1eec78dc_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.logo), 1))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(external_commonjs_vue_commonjs2_vue_root_Vue_["TransitionGroup"], { name: "fade" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        (!$props.keyCollapse)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", logovue_type_template_id_1eec78dc_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.indexTitle), 1))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ]),
      _: 1
    })
  ]))
}
// CONCATENATED MODULE: ./packages/theme/src/logo.vue?vue&type=template&id=1eec78dc

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/logo.vue?vue&type=script&lang=js

/* harmony default export */ var logovue_type_script_lang_js = ({
	name: "logo",
	props: {
		keyCollapse: {
			type: Boolean,
			default: false
		},
		logoSrc: {
			type:String,
			default(){
				return '';
			}
		},
		website: {
			type: Object,
			default() {
				return {
					indexTitle: "政务监管管理系统",
					logo: "政",
					//配置菜单的属性
					menu: {
						props: {
							label: "label",
							path: "path",
							icon: "icon",
							children: "children"
						}
					}
				};
			}
		}
	},
	data() {
		return {};
	},
	created() {},
	methods: {}
});

// CONCATENATED MODULE: ./packages/theme/src/logo.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme/src/logo.vue





const logo_exports_ = /*#__PURE__*/exportHelper_default()(logovue_type_script_lang_js, [['render',logovue_type_template_id_1eec78dc_render]])

/* harmony default export */ var logo = (logo_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/sidebar/sidebarItem.vue?vue&type=template&id=7b7c3f76


const sidebarItemvue_type_template_id_7b7c3f76_hoisted_1 = { class: "menu-wrapper" }
const sidebarItemvue_type_template_id_7b7c3f76_hoisted_2 = ["src"]
const sidebarItemvue_type_template_id_7b7c3f76_hoisted_3 = ["src"]
const sidebarItemvue_type_template_id_7b7c3f76_hoisted_4 = ["src"]
const sidebarItemvue_type_template_id_7b7c3f76_hoisted_5 = ["src"]
const sidebarItemvue_type_template_id_7b7c3f76_hoisted_6 = ["src"]

function sidebarItemvue_type_template_id_7b7c3f76_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_menu_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-menu-item")
  const _component_sidebar_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebar-item", true)
  const _component_el_sub_menu = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-sub-menu")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", sidebarItemvue_type_template_id_7b7c3f76_hoisted_1, [
    (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.menu, (item) => {
      return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, [
        ($options.validatenull(item[$options.childrenKey]) && $options.vaildRoles(item))
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_menu_item, {
              index: item[$options.pathKey],
              onClick: $event => ($options.open(item)),
              key: item[$options.labelKey],
              class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({ 'is-active': $options.vaildAvtive(item) })
            }, {
              title: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$options.labelKey]), 1)
              ]),
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
                  class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(item[$options.iconKey])
                }, null, 2),
                (item[$options.iconKey])
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                      key: 0,
                      src: item[$options.iconKey],
                      class: "icon",
                      alt: ""
                    }, null, 8, sidebarItemvue_type_template_id_7b7c3f76_hoisted_2))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                (item[$options.iconKey])
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                      key: 1,
                      src: $options.dynamicIcon(item[$options.iconKey]),
                      class: "icon_sel",
                      alt: ""
                    }, null, 8, sidebarItemvue_type_template_id_7b7c3f76_hoisted_3))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
              ]),
              _: 2
            }, 1032, ["index", "onClick", "class"]))
          : (!$options.validatenull(item[$options.childrenKey]) && $options.vaildRoles(item))
            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_sub_menu, {
                index: item[$options.pathKey],
                key: item[$options.labelKey]
              }, {
                title: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
                    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(item[$options.iconKey])
                  }, null, 2),
                  (item[$options.iconKey])
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                        key: 0,
                        src: item[$options.iconKey],
                        class: "icon"
                      }, null, 8, sidebarItemvue_type_template_id_7b7c3f76_hoisted_4))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                  (item[$options.iconKey])
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                        key: 1,
                        src: $options.dynamicIcon(item[$options.iconKey]),
                        class: "icon_sel"
                      }, null, 8, sidebarItemvue_type_template_id_7b7c3f76_hoisted_5))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
                    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({ 'el-menu--display': $props.collapse && $props.first })
                  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$options.labelKey]), 3)
                ]),
                default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(item[$options.childrenKey], (child, cindex) => {
                    return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, [
                      ($options.validatenull(child[$options.childrenKey]))
                        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_menu_item, {
                            index: child[$options.pathKey],
                            onClick: $event => ($options.open(child)),
                            class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({ 'is-active': $options.vaildAvtive(child) }),
                            key: child[$options.labelKey]
                          }, {
                            title: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(child[$options.labelKey]), 1)
                            ]),
                            default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
                                class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(child[$options.iconKey])
                              }, null, 2),
                              (child[$options.iconKey])
                                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                                    key: 0,
                                    src: child[$options.iconKey]
                                  }, null, 8, sidebarItemvue_type_template_id_7b7c3f76_hoisted_6))
                                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
                            ]),
                            _: 2
                          }, 1032, ["index", "onClick", "class"]))
                        : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_sidebar_item, {
                            menu: [child],
                            key: cindex,
                            props: $props.props,
                            screen: $props.screen,
                            collapse: $props.collapse,
                            onOpen: $options.open
                          }, null, 8, ["menu", "props", "screen", "collapse", "onOpen"]))
                    ], 64))
                  }), 256))
                ]),
                _: 2
              }, 1032, ["index"]))
            : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ], 64))
    }), 256))
  ]))
}
// CONCATENATED MODULE: ./packages/theme/src/sidebar/sidebarItem.vue?vue&type=template&id=7b7c3f76

// CONCATENATED MODULE: ./packages/theme/src/sidebar/config.js
/* eslint-disable semi */
/* eslint-disable eol-last */
/* harmony default export */ var config = ({
  propsDefault: {
    label: 'label',
    path: 'path',
    icon: 'icon',
    children: 'children'
  }
});
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/sidebar/sidebarItem.vue?vue&type=script&lang=js



let toRouter;
let fromRouter;
/* harmony default export */ var sidebarItemvue_type_script_lang_js = ({
	name: "sidebarItem",
	data() {
		return {
			config: config
		};
	},
	props: {
		menu: {
			type: Array
		},
		screen: {
			type: Number
		},
		first: {
			type: Boolean,
			default: false
		},
		props: {
			type: Object,
			default: () => {
				return {};
			}
		},
		collapse: {
			type: Boolean
		},
		nowTagValue: {
			type: String
		}
	},
	created() {},
	mounted() {},
	computed: {
		labelKey() {
			return this.props.label || this.config.propsDefault.label;
		},
		pathKey() {
			return this.props.path || this.config.propsDefault.path;
		},
		iconKey() {
			return this.props.icon || this.config.propsDefault.icon;
		},
		dynamicIcon() {
			return function(path) {
				let index = path.lastIndexOf(".");
				path = path.slice(0, index) + "_1" + path.slice(index);
				return path;
			};
		},
		childrenKey() {
			return this.props.children || this.config.propsDefault.children;
		}
	},
	watch: {
		// 利用watch方法检测路由变化：
		$route: {
			handler: function(val, oldVal) {
				toRouter = val;
				if (this.isInMenu(oldVal)) {
					fromRouter = oldVal;
				}
			},
			// 深度观察监听
			deep: true
		}
	},
	methods: {
		// 指定路由检验是否在菜单中存在
		isInMenu(router) {
			let result = 0;
			this.menu.forEach(obj => {
				result += this.checkMenu(obj, router) ? 0 : 1;
			});
			return result == 0 ? false : true;
		},
		checkMenu(obj, router) {
			if (!router || obj.path == router.path) {
				return false;
			} else {
				let result = 0;
				obj.children.forEach(obj => {
					result += this.checkMenu(obj, router) ? 0 : 1;
				});
				return result == 0 ? true : false;
			}
		},
		vaildAvtive(item) {
			let customize = false;
			if (
				fromRouter &&
				!this.isInMenu(toRouter) &&
				fromRouter.path == item[this.pathKey]
			) {
				customize = true;
			}
			const groupFlag = (item["group"] || []).some(ele =>
				this.$route ? this.$route.path.includes(ele) : false
			);
			return (
				this.nowTagValue === item[this.pathKey] ||
				groupFlag ||
				customize
			);
		},
        // eslint-disable-next-line no-unused-vars
		vaildRoles(item) {
			return true;
		},
		validatenull(val) {
			return validatenull(val);
		},
		setCollapse() {
			this.$emit('setCollapse');
			// this.$parent.setCollapse();
		},
		open(item) {
			if (this.screen <= 1) this.setCollapse();
			this.$emit("open", item);
		}
	}
});

// CONCATENATED MODULE: ./packages/theme/src/sidebar/sidebarItem.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme/src/sidebar/sidebarItem.vue





const sidebarItem_exports_ = /*#__PURE__*/exportHelper_default()(sidebarItemvue_type_script_lang_js, [['render',sidebarItemvue_type_template_id_7b7c3f76_render]])

/* harmony default export */ var sidebarItem = (sidebarItem_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/sidebar/index.vue?vue&type=script&lang=js



/* harmony default export */ var sidebarvue_type_script_lang_js = ({
	name: "sidebar",
	components: { sidebarItem: sidebarItem, logo: logo },
	props: {
		uniqueOpened:{
			type:Boolean,
			default(){
				return false
			}
		},
		isCollapse: {
			type: Boolean,
			default: false
		},
		screen: {
			type: Number,
			default: 2
		},
		website: {
			type: Object,
			default() {
				return {
					indexTitle: "政务监管管理系统",
					logo: "政",
					//配置菜单的属性
					menu: {
						props: {
							label: "label",
							path: "path",
							icon: "icon",
							children: "children"
						}
					}
				};
			}
		},
		nowTagValue: {
			type: String
		},
		menu: {
			type: Array,
			default() {
				return [];
			}
		},
		logoSrc: {
			type:String,
			default(){
				return '';
			}
		},
	},
	data() {
		return {
			// temp:this.isCollapse,
			keyCollapse:this.isCollapse
		};
	},
	created() {
	},
	watch:{
		isCollapse(n){
			let screen=this.getScreen();
			// this.temp=screen > 1 ? n : false;
			// this.keyCollapse=this.temp;
			this.keyCollapse=screen > 1 ? n : false;
		}
	},
	// computed: {
	// 	keyCollapse() {
	// 		let screen=this.getScreen();
	// 		return screen > 1 ? this.temp : false;
	// 	}
	// },
	mounted() {
	},
	methods: {
		setCollapse(){
			// this.$parent.isCollapse=!this.$parent.isCollapse;
			// this.$emit('setCollapse')
		},
		open(item) {
			this.$emit("open", item);
		},
		getScreen: function() {
			let width = document.body.clientWidth;
			if (width >= 1200) {
				return 3; //大屏幕
			} else if (width >= 992) {
				return 2; //中屏幕
			} else if (width >= 768) {
				return 1; //小屏幕
			} else {
				return 0; //超小屏幕
			}
		},
	}
});

// CONCATENATED MODULE: ./packages/theme/src/sidebar/index.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme/src/sidebar/index.vue





const sidebar_exports_ = /*#__PURE__*/exportHelper_default()(sidebarvue_type_script_lang_js, [['render',sidebarvue_type_template_id_6a20d84e_render]])

/* harmony default export */ var sidebar = (sidebar_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme/src/main.vue?vue&type=script&lang=js




/* harmony default export */ var src_mainvue_type_script_lang_js = ({
  components: {
    top: src_top,
    sidebar: sidebar
  },
  name: "IrTheme",
  data() {
    return {
      isCollapse: false,
      screen: 2,
      chooseTheme: {
        [this.themeOption.name]: themeObj[0].name,
        [this.themeOption.className]: themeObj[0].className
      },
      location: location
    };
  },
  props: {
    website: {
      type: Object,
      default() {
        return {};
      }
    },
    menu: {
      type: Array,
      default() {
        return [];
      }
    },
    breadCrumb: {
      type: Array,
      default() {
        return [];
      }
    },
    theme: {
      type: String,
      default() {
        return themeObj[0].className;
      }
    },
    nowTagValue: {
      type: String
    },
    irMainPadding: {
      type: String,
      default() {
        return "24px";
      }
    },
    logoSrc: {
      type: String,
      default() {
        return "";
      }
    },
    onlyShowMainArea: {
      type: Boolean,
      default() {
        return false;
      }
    },
    themeObj: {
      type: Array,
      default() {
        return [themeObj[0]];
      }
    },
    themeOption: {
      type: Object,
      default() {
        return {
          name: "name",
          className: "className"
        };
      }
    },
    uniqueOpened: {
      type: Boolean,
      default() {
        return false;
      }
    },
    title: String,
    allSystemList:{
      type:Array,
      default:function () {
        return []
      }
    },
    showChangeSystem:{
      type:Boolean,
      default:false
    },
    systemName:{
      type:String,
      default:''
    }
  },
  computed: {
    defaultTitle(){
      return this.breadCrumb.length > 0 ? this.breadCrumb.slice(0).pop().name : ''
    }
  },
  watch: {
    //监听主题变化赋值主题
      // eslint-disable-next-line no-unused-vars
    theme(newVal) {
      this.themeObj.map(item => {
        if (item[this.themeOption.className] == this.theme) {
          this.chooseTheme = item;
          return;
        }
      });
    },
    themeObj(newVal) {
      newVal.map(item => {
        if (item[this.themeOption.className] == this.theme) {
          this.chooseTheme = item;
          return;
        }
      });
    },
    isCollapse(nVal) {
      this.$emit("collapse-change", nVal);
    }
  },
  created() {
    this.themeObj.map(item => {
      if (item[this.themeOption.className] == this.theme) {
        this.chooseTheme = item;
        return;
      }
    });
  },
  mounted() {
    this.init();
    this.resize();
  },
  methods: {
    //面包屑匹配
    breadMatch(bread) {
      this.matchPatch(this.menu, bread);
      // this.$router.push({path:bread.path});
      return;
    },
    matchPatch(list, bread) {
      for (let item of list) {
        if (item.path === bread.path) {
          if (item.component) {
            this.$router.push({ path: bread.path });
          } else {
            return;
          }
        } else {
          if (item.children.length > 0) {
            this.matchPatch(item.children, bread);
          }
        }
      }
    },
    open(item) {
      this.$emit("open", item);
    },
    setCollapse() {
      this.isCollapse = !this.isCollapse;
    },
    showCollapse() {
      this.isCollapse = !this.isCollapse;
    },
    // 屏幕检测
    init() {
      this.screen = this.getScreen();
      // this.isCollapse = this.getScreen() <= 1 ? true : false;
    },
    resize() {
      window.onresize = () => {
        // setTimeout(() => {
        // this.init();
        this.isCollapse = this.getScreen() <= 1 ? true : false;
        // }, 0);
      };
    },
    getScreen: function() {
      let width = document.body.clientWidth;
      if (width >= 1200) {
        return 3; //大屏幕
      } else if (width >= 992) {
        return 2; //中屏幕
      } else if (width >= 768) {
        return 1; //小屏幕
      } else {
        return 0; //超小屏幕
      }
    },
    changeTheme(obj) {
      this.$emit("changeTheme", obj);
    }
  }
});

// CONCATENATED MODULE: ./packages/theme/src/main.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme/src/main.vue





const src_main_exports_ = /*#__PURE__*/exportHelper_default()(src_mainvue_type_script_lang_js, [['render',mainvue_type_template_id_d58854d4_render]])

/* harmony default export */ var src_main = (src_main_exports_);
// CONCATENATED MODULE: ./packages/theme/index.js


/* istanbul ignore next */
src_main.install = function(Vue) {
  Vue.component(src_main.name, src_main);
};

/* harmony default export */ var theme = (src_main);

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/main.vue?vue&type=template&id=d1092bf6


const mainvue_type_template_id_d1092bf6_hoisted_1 = ["onClick"]
const mainvue_type_template_id_d1092bf6_hoisted_2 = {
  key: 1,
  style: {"text-decoration":"none"}
}
const mainvue_type_template_id_d1092bf6_hoisted_3 = { class: "ir-main-div" }

function mainvue_type_template_id_d1092bf6_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_top = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("top")
  const _component_sidebar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebar")
  const _component_el_breadcrumb_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-breadcrumb-item")
  const _component_el_breadcrumb = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-breadcrumb")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['ir-theme-box', $data.isCollapse ? 'ir--collapse' : ''])
  }, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_top, {
      class: "itb-header",
      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ 'margin-left': $data.layoutMarginLeft}),
      isCollapse: $data.isCollapse,
      screen: $data.screen,
      website: $props.website
    }, {
      topBar: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "topBarRight")
      ]),
      _: 3
    }, 8, ["style", "isCollapse", "screen", "website"]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_sidebar, {
      class: "itb-menu",
      onOpen: $options.open,
      website: $props.website,
      isCollapse: $data.isCollapse,
      screen: $data.screen,
      menu: $props.menu,
      nowTagValue: $props.nowTagValue,
      logoSrc: $props.logoSrc,
      uniqueOpened: $props.uniqueOpened,
      onSetCollapse: $options.setCollapse,
      commonlyUsed: $options.commonlyUsedCopy,
      "onUpdate:commonlyUsed": _cache[0] || (_cache[0] = $event => (($options.commonlyUsedCopy) = $event)),
      "head-info": $props.headInfo,
      badges: $props.badges,
      mode: $props.mode,
      "list-load": $props.listLoad,
      "common-limit": $props.commonLimit,
      "preview-count": $props.previewCount,
      "preview-list": $props.previewList,
      "notice-anno-props": $props.noticeAnnoProps,
      onNoticeaMore: _cache[1] || (_cache[1] = $event => (_ctx.$emit('noticea-more'))),
      onTaskBoard: $options.handleTaskBoard,
      onNoticeBoard: $options.handleNoticeBoard,
      ref: "sidebar"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createSlots"])({ _: 2 }, [
      (_ctx.$slots.task)
        ? {
            name: "task",
            fn: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "task")
            ])
          }
        : undefined,
      (_ctx.$slots.systemMessage)
        ? {
            name: "systemMessage",
            fn: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "systemMessage")
            ])
          }
        : undefined,
      (_ctx.$slots.noticeAnno)
        ? {
            name: "noticeAnno",
            fn: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "noticeAnno")
            ])
          }
        : undefined
    ]), 1032, ["onOpen", "website", "isCollapse", "screen", "menu", "nowTagValue", "logoSrc", "uniqueOpened", "onSetCollapse", "commonlyUsed", "head-info", "badges", "mode", "list-load", "common-limit", "preview-count", "preview-list", "notice-anno-props", "onTaskBoard", "onNoticeBoard"]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-layout", {'ir-theme__hide':$props.onlyShowMainArea}]),
      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ 'margin-left': $data.layoutMarginLeft})
    }, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_breadcrumb, {
        class: "irb-main-top",
        "separator-class": "el-icon-arrow-right"
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
          (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.breadCrumb, (bread, index) => {
            return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_breadcrumb_item, { key: index }, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                (bread.path)
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
                      key: 0,
                      style: {"text-decoration":"none"},
                      onClick: $event => ($options.breadMatch(bread))
                    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(bread.name), 9, mainvue_type_template_id_d1092bf6_hoisted_1))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                (!bread.path)
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", mainvue_type_template_id_d1092bf6_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(bread.name), 1))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
              ]),
              _: 2
            }, 1024))
          }), 128))
        ]),
        _: 1
      }),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_d1092bf6_hoisted_3, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "main")
      ])
    ], 6)
  ], 2))
}
// CONCATENATED MODULE: ./packages/theme-box/src/main.vue?vue&type=template&id=d1092bf6

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/top/index.vue?vue&type=template&id=73861c1b


const topvue_type_template_id_73861c1b_hoisted_1 = { class: "itb-top" }
const topvue_type_template_id_73861c1b_hoisted_2 = { class: "top-bar__right" }
const topvue_type_template_id_73861c1b_hoisted_3 = { class: "top-bar__slot" }

function topvue_type_template_id_73861c1b_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", topvue_type_template_id_73861c1b_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", topvue_type_template_id_73861c1b_hoisted_2, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", topvue_type_template_id_73861c1b_hoisted_3, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "topBar")
      ])
    ])
  ]))
}
// CONCATENATED MODULE: ./packages/theme-box/src/top/index.vue?vue&type=template&id=73861c1b

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/top/top-setting.vue?vue&type=template&id=7d56ccd2


const top_settingvue_type_template_id_7d56ccd2_hoisted_1 = { class: "setting" }
const top_settingvue_type_template_id_7d56ccd2_hoisted_2 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "setting__header" }, "主题设置", -1)
const top_settingvue_type_template_id_7d56ccd2_hoisted_3 = { class: "setting__body setting__about" }
const top_settingvue_type_template_id_7d56ccd2_hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "setting__header" }, " 设置 ", -1)
const top_settingvue_type_template_id_7d56ccd2_hoisted_5 = { class: "setting__body setting__form theme-setting-wrap" }

function top_settingvue_type_template_id_7d56ccd2_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_radio = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-radio")
  const _component_el_radio_group = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-radio-group")
  const _component_el_scrollbar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-scrollbar")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", top_settingvue_type_template_id_7d56ccd2_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["setting__shade", { 'setting__shade--show': $data.isShade }]),
      onClick: _cache[0] || (_cache[0] = (...args) => ($options.close && $options.close(...args)))
    }, null, 2),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
      class: "el-icon-more setting__icon",
      onClick: _cache[1] || (_cache[1] = (...args) => ($options.open && $options.open(...args)))
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["setting__content", { 'setting__content--show': $data.box }])
    }, [
      top_settingvue_type_template_id_7d56ccd2_hoisted_2,
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_settingvue_type_template_id_7d56ccd2_hoisted_3, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, "当前系统：" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.indexTitle), 1)
      ]),
      top_settingvue_type_template_id_7d56ccd2_hoisted_4,
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_scrollbar, { style: {"height":"calc(100% - 180px)"} }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_settingvue_type_template_id_7d56ccd2_hoisted_5, [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_radio_group, {
              modelValue: $data.irTheme,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => (($data.irTheme) = $event)),
              onChange: _cache[3] || (_cache[3] = $event => ($options.switchTheme($data.irTheme)))
            }, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.themeObj, (item, k) => {
                  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", { key: k }, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_radio, {
                      label: item[$props.themeOption.className]
                    }, {
                      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$props.themeOption.name]), 1)
                      ]),
                      _: 2
                    }, 1032, ["label"])
                  ]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ]),
        _: 1
      })
    ], 2)
  ]))
}
// CONCATENATED MODULE: ./packages/theme-box/src/top/top-setting.vue?vue&type=template&id=7d56ccd2

// CONCATENATED MODULE: ./packages/theme-box/src/util/validate.js
/* eslint-disable eol-last */
/* eslint-disable eqeqeq */
/* eslint-disable no-mixed-spaces-and-tabs */
/**
 * 判断是否为空
 */
function validate_validatenull(val) {
  if (typeof val === 'boolean') {
	  return false;
  }
  if (typeof val === 'number') {
	  return false;
  }
  if (val instanceof Array) {
	  if (val.length == 0) return true;
  } else if (val instanceof Object) {
	  if (JSON.stringify(val) === '{}') return true;
  } else {
	  if (val == 'null' || val == null || val == 'undefined' || val == undefined || val == '') return true;
	  return false;
  }
  return false;
}
// CONCATENATED MODULE: ./packages/theme-box/src/util/setting.js
/* eslint-disable eol-last */
/* eslint-disable semi */

const setting_dicData = [{
  label: '开启',
  value: 'true'
}, {
  label: '关闭',
  value: 'false'
}]
const setting_list = [{
  key: 'showTag',
  commit: 'SET_SHOWTAG'
}, {
  key: 'showTheme',
  commit: 'SET_SHOWTHEME'
}, {
  key: 'showColor',
  commit: 'SET_SHOWCOLOR'
}, {
  key: 'showLock',
  commit: 'SET_SHOWLOCK'
}, {
  key: 'showDebug',
  commit: 'SET_SHOWDEBUG'
}, {
  key: 'showFullScren',
  commit: 'SET_SHOWFULLSCREN'
}, {
  key: 'showCollapse',
  commit: 'SET_SHOWCOLLAPSE'
}, {
  key: 'showSearch',
  commit: 'SET_SHOWSEARCH'
}, {
  key: 'showMenu',
  commit: 'SET_SHOWMENU'
}]
const util_setting_option = (safe) => {
  const _safe = safe;
  return {
    submitBtn: false,
    column: [{
      label: '标签',
      prop: 'showTag',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '日志',
      prop: 'showDebug',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '主题',
      prop: 'showTheme',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '主题色',
      prop: 'showColor',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '全屏',
      prop: 'showFullScren',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '锁屏',
      prop: 'showLock',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '搜索',
      prop: 'showSearch',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '缩放',
      prop: 'showCollapse',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '顶部菜单',
      prop: 'showMenu',
      type: 'switch',
      span: 24,
      dicData: setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }]
  }
}
const setting_themeObj = [
  { name: '深海蓝（默认）', className: 'irThemeDefault' },
  { name: '天青蓝', className: 'irThemePlain' },
  { name: '极光蓝', className: 'irThemeLighterBlue' },
  { name: '紫罗兰', className: 'irThemeLinearGradient'}
];
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/top/top-setting.vue?vue&type=script&lang=js



/* harmony default export */ var top_top_settingvue_type_script_lang_js = ({
	data() {
		return {
			box: false,
			form: {},
			list: setting_list,
			option: util_setting_option(this),
			isShade: false,
			irTheme:this.chooseTheme[this.themeOption.className],
			beforTheme:this.chooseTheme[this.themeOption.className],
		};
	},
	props: {
		website: {
			type: Object,
			default() {
				return {
					indexTitle: "政务监管管理系统",
					logo: "政",
					//配置菜单的属性
					menu: {
						props: {
							label: "label",
							path: "path",
							icon: "icon",
							children: "children"
						}
					}
				};
			}
		},
		chooseTheme: {
			type: Object,
		},
		themeObj: {
			type: Array,
			default(){
				return []
			}
		},
		themeOption:{
			type:Object
		}
	},
	computed: {},
	created() {
		this.init();
	},
	watch:{
		chooseTheme(newVal){
			this.irTheme=newVal[this.themeOption.className];
			this.beforTheme=newVal[this.themeOption.className];
			this.setTheme();
		}
	},
	mounted(){
		this.setTheme();
	},
	methods: {
		setTheme(){
			let ele = document.querySelector('.ir-theme');
			ele.classList.remove(this.beforTheme);
			ele.classList.add(this.chooseTheme[this.themeOption.className]);
		},
		switchTheme(theme) {
			let obj = {};
			for(let item of this.themeObj){
				if(item[this.themeOption.className] == theme){
					obj=item;
					break;
				}
			}
			let ele = document.querySelector('.ir-theme');
			ele.classList.remove(this.beforTheme);
			ele.classList.add(theme);
			this.beforTheme=theme;
			//通知父级发生主题改变
			this.$emit('changeTheme',obj);
		},
		close() {
			this.box = false;
			this.isShade = false;
		},
		set(key) {
            // eslint-disable-next-line no-unused-vars
			const ele = this.find(key);
			// this.$store.commit(ele.commit, eval(this.form[ele.key]));
		},
		find(key) {
			return this.list.filter(ele => ele.key === key)[0];
		},
		init() {
			this.list.forEach(ele => {
				this.form[ele.key] = validate_validatenull(this[ele.key])
					? "true"
					: this[ele.key] + "";
				this.set(ele.key);
			});
		},
		open() {
			if(this.isIe() ==-1 || this.isIe() =='edge'){
				this.box = true;
				this.isShade = true;
			}else{
				this.$message.info('当前功能不支持ie浏览器')
			}
		},
		isIe(){
            var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串  
            var isIE = userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1; //判断是否IE<11浏览器  
            var isEdge = userAgent.indexOf("Edge") > -1 && !isIE; //判断是否IE的Edge浏览器  
            var isIE11 = userAgent.indexOf('Trident') > -1 && userAgent.indexOf("rv:11.0") > -1;
            if(isIE) {
                var reIE = new RegExp("MSIE (\\d+\\.\\d+);");
                reIE.test(userAgent);
                var fIEVersion = parseFloat(RegExp["$1"]);
                if(fIEVersion == 7) {
                    return 7;
                } else if(fIEVersion == 8) {
                    return 8;
                } else if(fIEVersion == 9) {
                    return 9;
                } else if(fIEVersion == 10) {
                    return 10;
                } else {
                    return 6;//IE版本<=7
                }   

            } else if(isEdge) {
                return 'edge';//edge
            } else if(isIE11) {
                return 11; //IE11  
            }else{
                return -1;//不是ie浏览器
            }

		}
	}
});

// CONCATENATED MODULE: ./packages/theme-box/src/top/top-setting.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-box/src/top/top-setting.vue





const top_top_setting_exports_ = /*#__PURE__*/exportHelper_default()(top_top_settingvue_type_script_lang_js, [['render',top_settingvue_type_template_id_7d56ccd2_render]])

/* harmony default export */ var top_top_setting = (top_top_setting_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/top/index.vue?vue&type=script&lang=js


/* harmony default export */ var src_topvue_type_script_lang_js = ({
	name: "top",
	data() {
		return {};
	},
	filters: {},
	components: {
        // eslint-disable-next-line vue/no-unused-components
		topSetting: top_top_setting
	},
	props: {
		isCollapse: {
			type: Boolean,
			default: false
		},
		screen: {
			type: Number,
			default: 2
		},
		website: {
			type: Object,
			default() {
				return {
					indexTitle: "政务监管管理系统",
					logo: "政",
					//配置菜单的属性
					menu: {
						props: {
							label: "label",
							path: "path",
							icon: "icon",
							children: "children"
						}
					}
				};
			}
		},
		themeObj: {
			type: Array,
			default(){
				return []
			}
		},
		chooseTheme: {
			type: Object,
		},
		themeOption:{
			type:Object
		}
	},
	created() {
	},
	mounted() {},
	methods: {
		setCollapse() {
			this.$parent.showCollapse();
		},
		//通知父级主题改变
		changeTheme(obj){
			this.$emit('changeTheme',obj);
		}
	}
});

// CONCATENATED MODULE: ./packages/theme-box/src/top/index.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-box/src/top/index.vue





const src_top_exports_ = /*#__PURE__*/exportHelper_default()(src_topvue_type_script_lang_js, [['render',topvue_type_template_id_73861c1b_render]])

/* harmony default export */ var theme_box_src_top = (src_top_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/sidebar/index.vue?vue&type=template&id=58785e4f


const sidebarvue_type_template_id_58785e4f_hoisted_1 = { class: "ir-sidebar" }
const sidebarvue_type_template_id_58785e4f_hoisted_2 = { class: "theme-box" }
const sidebarvue_type_template_id_58785e4f_hoisted_3 = { class: "theme-box-module system-info" }
const sidebarvue_type_template_id_58785e4f_hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "head-load-error" }, null, -1)
const sidebarvue_type_template_id_58785e4f_hoisted_5 = { class: "info" }
const sidebarvue_type_template_id_58785e4f_hoisted_6 = { class: "info-item info-name" }
const sidebarvue_type_template_id_58785e4f_hoisted_7 = {
  key: 0,
  class: "info-item"
}
const sidebarvue_type_template_id_58785e4f_hoisted_8 = {
  key: 1,
  class: "info-item"
}
const _hoisted_9 = {
  key: 0,
  class: "theme-box-module"
}
const _hoisted_10 = { class: "theme-box-list task-message" }
const _hoisted_11 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "fake-img" }, null, -1)
const _hoisted_12 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, "我的待办", -1)
const _hoisted_13 = {
  key: 0,
  class: "badge"
}
const _hoisted_14 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", { class: "el-icon-arrow-right f-right" }, null, -1)
const _hoisted_15 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "fake-img" }, null, -1)
const _hoisted_16 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, "通知公告", -1)
const _hoisted_17 = {
  key: 0,
  class: "badge"
}
const _hoisted_18 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", { class: "el-icon-arrow-right f-right" }, null, -1)
const _hoisted_19 = { class: "board" }
const _hoisted_20 = { class: "theme-box-module" }
const _hoisted_21 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "modify" }, [
  /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, "常用功能")
], -1)
const _hoisted_22 = { class: "theme-box-list ability" }
const _hoisted_23 = ["onClick"]
const _hoisted_24 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", { class: "m-text" }, "添加常用", -1)
const _hoisted_25 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", { class: "m-icon" }, [
  /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", { class: "el-icon-plus" })
], -1)
const _hoisted_26 = [
  _hoisted_24,
  _hoisted_25
]
const _hoisted_27 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "fake-img" }, null, -1)
const _hoisted_28 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "fake-img" }, null, -1)
const _hoisted_29 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", { class: "is-center" }, "—— 暂无数据 ——", -1)
const _hoisted_30 = { class: "notice-container" }
const _hoisted_31 = {
  class: "notice-list",
  ref: "noticea"
}
const _hoisted_32 = ["onClick"]
const _hoisted_33 = { class: "notice-title" }
const _hoisted_34 = { class: "notice-label" }
const _hoisted_35 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("更多")
const _hoisted_36 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", null, "当前使用", -1)
const _hoisted_37 = { class: "common-list" }
const _hoisted_38 = { class: "f-right" }
const _hoisted_39 = ["onClick"]
const _hoisted_40 = { style: {"flex":"1"} }
const _hoisted_41 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("取 消")
const _hoisted_42 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("确 定")

function sidebarvue_type_template_id_58785e4f_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_logo = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("logo")
  const _component_sidebar_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebar-item")
  const _component_el_menu = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-menu")
  const _component_el_image = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-image")
  const _component_el_tooltip = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-tooltip")
  const _component_el_scrollbar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-scrollbar")
  const _component_el_col = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-col")
  const _component_el_row = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-row")
  const _component_el_tab_pane = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-tab-pane")
  const _component_el_button = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-button")
  const _component_el_tabs = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-tabs")
  const _component_a_board = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("a-board")
  const _component_el_checkbox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-checkbox")
  const _component_el_tree = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-tree")
  const _component_el_dialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-dialog")
  const _directive_loading = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDirective"])("loading")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", sidebarvue_type_template_id_58785e4f_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_logo, {
      website: $props.website,
      logoSrc: $props.logoSrc,
      keyCollapse: $props.isCollapse
    }, null, 8, ["website", "logoSrc", "keyCollapse"]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_scrollbar, { class: "ir-menu-sidebar-container" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_menu, {
          style: {"width":"100%"},
          "unique-opened": $props.uniqueOpened,
          "default-active": $props.nowTagValue,
          mode: "vertical",
          "show-timeout": 200,
          collapse: $props.isCollapse
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_sidebar_item, {
              onSetCollapse: $options.setCollapse,
              menu: $props.menu,
              first: "",
              onOpen: $options.open,
              screen: $props.screen,
              props: $props.website.menu.props,
              collapse: $props.isCollapse
            }, null, 8, ["onSetCollapse", "menu", "onOpen", "screen", "props", "collapse"])
          ]),
          _: 1
        }, 8, ["unique-opened", "default-active", "collapse"]), [
          [external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], $data.menuOrForm === 'menu']
        ]),
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", sidebarvue_type_template_id_58785e4f_hoisted_2, [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", sidebarvue_type_template_id_58785e4f_hoisted_3, [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_image, {
              src: $props.headInfo.headSrc,
              class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])($props.isCollapse ? 'small-size' : '')
            }, {
              error: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                sidebarvue_type_template_id_58785e4f_hoisted_4
              ]),
              _: 1
            }, 8, ["src", "class"]),
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", sidebarvue_type_template_id_58785e4f_hoisted_5, [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", sidebarvue_type_template_id_58785e4f_hoisted_6, "你好，" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.headInfo.name), 1),
              ($props.headInfo.deptName)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", sidebarvue_type_template_id_58785e4f_hoisted_7, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_tooltip, {
                      disabled: $data.dnDisabled,
                      content: $props.headInfo.deptName,
                      placement: "right",
                      effect: "light"
                    }, {
                      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
                          class: "info-dept",
                          ref: "deptName"
                        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.headInfo.deptName), 513)
                      ]),
                      _: 1
                    }, 8, ["disabled", "content"])
                  ]))
                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
              ($props.headInfo.role)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", sidebarvue_type_template_id_58785e4f_hoisted_8, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_tooltip, {
                      disabled: $data.rDisabled,
                      content: $props.headInfo.role,
                      placement: "right",
                      effect: "light"
                    }, {
                      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
                          class: "info-role",
                          ref: "role"
                        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.headInfo.role), 513)
                      ]),
                      _: 1
                    }, 8, ["disabled", "content"])
                  ]))
                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
            ], 512), [
              [external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], !$props.isCollapse]
            ])
          ]),
          ($props.badges[0] !== -2 || $props.badges !== -2)
            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_9, [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", _hoisted_10, [
                  ($props.badges[0] !== -2)
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
                        key: 0,
                        onClick: _cache[0] || (_cache[0] = (...args) => ($options.handleWork && $options.handleWork(...args))),
                        ref: "workingTrigger"
                      }, [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [
                          _hoisted_11,
                          _hoisted_12,
                          ($props.badges[0] !== -1)
                            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.badges[0]), 1))
                            : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
                        ]),
                        _hoisted_14
                      ], 512))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                  ($props.badges[1] !== -2)
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
                        key: 1,
                        onClick: _cache[1] || (_cache[1] = (...args) => ($options.handleRead && $options.handleRead(...args))),
                        ref: "readingTrigger"
                      }, [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [
                          _hoisted_15,
                          _hoisted_16,
                          ($props.badges[1] !== -1)
                            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.badges[1]), 1))
                            : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
                        ]),
                        _hoisted_18
                      ], 512))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
                ]),
                (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($options.realPreviewList, (pre) => {
                  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
                    class: "first-message",
                    key: pre.unid
                  }, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_19, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(pre[$props.noticeAnnoProps.content]), 1)
                  ])), [
                    [external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], !$props.isCollapse]
                  ])
                }), 128))
              ]))
            : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_20, [
            _hoisted_21,
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", _hoisted_22, [
              (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(($props.commonlyUsed || $data.commonlyUsedCopy), (menu, index) => {
                return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_tooltip, {
                  key: menu.path,
                  effect: "light",
                  content: `${menu.label}${menu.parentLabel ? ('-' + menu.parentLabel) : ''}`,
                  placement: "right",
                  disabled: $data.tooltipState[index]
                }, {
                  default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", {
                      onClick: $event => ($options.open(menu)),
                      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['is-pointer', 'ability-' + index % 5])
                    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(menu.label) + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(menu.parentLabel ? ('-' + menu.parentLabel) : ''), 11, _hoisted_23)
                  ]),
                  _: 2
                }, 1032, ["content", "disabled"]))
              }), 128))
            ]),
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
              href: "javascript:void(0);",
              class: "m-btn",
              onClick: _cache[2] || (_cache[2] = (...args) => ($options.editCommonly && $options.editCommonly(...args)))
            }, _hoisted_26)
          ])
        ], 512), [
          [external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], $data.menuOrForm === 'form']
        ])
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_row, { class: "mode-bar" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_col, {
          span: 12,
          onClick: _cache[3] || (_cache[3] = $event => ($options.handleSwitch('form'))),
          class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['is-center work-icon', $data.menuOrForm === 'form' ? 'is-active' : ''])
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            _hoisted_27
          ]),
          _: 1
        }, 8, ["class"]),
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_col, {
          span: 12,
          onClick: _cache[4] || (_cache[4] = $event => ($options.handleSwitch('menu'))),
          class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['is-center menu-icon', $data.menuOrForm === 'menu' ? 'is-active': ''])
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            _hoisted_28
          ]),
          _: 1
        }, 8, ["class"])
      ]),
      _: 1
    }),
    (_ctx.$slots.task && $props.badges[0] !== -2)
      ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Transition"], {
          key: 0,
          name: "slide",
          onAfterEnter: $options.afterEnter,
          onBeforeEnter: $options.resetTaskSlotStyle,
          onBeforeLeave: $options.resetTaskSlotStyle
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
              class: "theme-box-slot",
              style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($data.taskSlotStyle),
              ref: "workingDraw"
            }, [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "task")
            ], 4), [
              [external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], $data.working]
            ])
          ]),
          _: 3
        }, 8, ["onAfterEnter", "onBeforeEnter", "onBeforeLeave"]))
      : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
    ($props.badges[1] !== -2)
      ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Transition"], {
          key: 1,
          name: "slide",
          onAfterEnter: _cache[7] || (_cache[7] = $event => ($data.infoSlotStyle = { right: '-310px' })),
          onBeforeEnter: _cache[8] || (_cache[8] = $event => ($data.infoSlotStyle = '')),
          onBeforeLeave: _cache[9] || (_cache[9] = $event => ($data.infoSlotStyle = ''))
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
              class: "theme-box-slot",
              style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($data.infoSlotStyle),
              ref: "readingDraw"
            }, [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_tabs, {
                modelValue: $data.activePane,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => (($data.activePane) = $event))
              }, {
                default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_tab_pane, {
                    label: "系统消息",
                    name: "sinfo"
                  }, {
                    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "systemMessage", {}, () => [
                        _hoisted_29
                      ])
                    ]),
                    _: 3
                  }),
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_tab_pane, {
                    label: "系统公告",
                    name: "noticea"
                  }, {
                    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "noticeAnno", {}, () => [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_30, [
                          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", _hoisted_31, [
                            (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($data.sysMessage, (msg) => {
                              return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
                                key: msg.unid || msg.id,
                                onClick: $event => ($options.seeDetail(msg))
                              }, [
                                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_33, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(msg[$props.noticeAnnoProps.title]), 1),
                                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_34, [
                                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(msg[$props.noticeAnnoProps.type]), 1),
                                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(msg[$props.noticeAnnoProps.releaseT]), 1)
                                ])
                              ], 8, _hoisted_32))
                            }), 128))
                          ])), [
                            [_directive_loading, $data.noticeLoading]
                          ]),
                          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, {
                            class: "notice-more",
                            type: "text",
                            onClick: _cache[5] || (_cache[5] = $event => (_ctx.$emit('noticea-more')))
                          }, {
                            default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                              _hoisted_35
                            ]),
                            _: 1
                          })
                        ])
                      ])
                    ]),
                    _: 3
                  })
                ]),
                _: 3
              }, 8, ["modelValue"])
            ], 4), [
              [external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], $data.reading]
            ])
          ]),
          _: 3
        }))
      : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_a_board, {
      anno: $data.anno,
      visible: $options.realShowBoard,
      "onUpdate:visible": _cache[10] || (_cache[10] = $event => (($options.realShowBoard) = $event)),
      props: $props.noticeAnnoProps,
      ref: "aBoard"
    }, null, 8, ["anno", "visible", "props"]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_dialog, {
      "append-to-body": "",
      "close-on-click-modal": false,
      title: "常用功能",
      modelValue: $data.showMidify,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => (($data.showMidify) = $event))
    }, {
      footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_row, null, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, {
              onClick: _cache[12] || (_cache[12] = $event => ($data.showMidify = false))
            }, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                _hoisted_41
              ]),
              _: 1
            }),
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_button, {
              type: "primary",
              onClick: $options.handleSure
            }, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                _hoisted_42
              ]),
              _: 1
            }, 8, ["onClick"])
          ]),
          _: 1
        })
      ]),
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_row, { class: "commonly-used-transfer" }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_col, { span: 12 }, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                _hoisted_36,
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", _hoisted_37, [
                  (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($data.commonlyUsedCopy, (menu, index) => {
                    return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
                      key: menu.path
                    }, [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(menu.label) + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(menu.parentLabel ? ('-' + menu.parentLabel) : ''), 1),
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_38, [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
                          class: "el-icon-error is-pointer",
                          onClick: $event => ($options.remove(index))
                        }, null, 8, _hoisted_39)
                      ])
                    ]))
                  }), 128))
                ])
              ]),
              _: 1
            }),
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_col, { span: 12 }, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", null, "最多可勾选" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.commonLimit) + "个常用功能", 1),
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_tree, {
                  data: $props.menu,
                  props: $props.website.menu.props,
                  "node-key": "path",
                  "default-expanded-keys": $options.openedSubMenu
                }, {
                  default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({data}) => [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_40, [
                      (!data.children || !data.children.length)
                        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_checkbox, {
                            key: 0,
                            label: data.path,
                            modelValue: $options.commonlyUsedCopyPath,
                            "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => (($options.commonlyUsedCopyPath) = $event)),
                            onChange: $event => ($options.addIn(data))
                          }, {
                            default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(data.label), 1)
                            ]),
                            _: 2
                          }, 1032, ["label", "modelValue", "onChange"]))
                        : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 1 }, [
                            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(data.label), 1)
                          ], 64))
                    ])
                  ]),
                  _: 1
                }, 8, ["data", "props", "default-expanded-keys"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/index.vue?vue&type=template&id=58785e4f

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/logo.vue?vue&type=template&id=48b12c02


const logovue_type_template_id_48b12c02_hoisted_1 = { class: "ir-logo" }
const logovue_type_template_id_48b12c02_hoisted_2 = { class: "ir-logo_img" }
const logovue_type_template_id_48b12c02_hoisted_3 = ["src"]
const logovue_type_template_id_48b12c02_hoisted_4 = {
  class: "ir-logo_subtitle",
  key: "0"
}
const logovue_type_template_id_48b12c02_hoisted_5 = {
  class: "ir-logo_title",
  key: "1"
}

function logovue_type_template_id_48b12c02_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", logovue_type_template_id_48b12c02_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", logovue_type_template_id_48b12c02_hoisted_2, [
      ($props.logoSrc)
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
            key: 0,
            width: "26",
            height: "26",
            src: $props.logoSrc,
            alt: "logo"
          }, null, 8, logovue_type_template_id_48b12c02_hoisted_3))
        : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Transition"], { name: "fade" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        ($props.keyCollapse)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", logovue_type_template_id_48b12c02_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.logo), 1))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(external_commonjs_vue_commonjs2_vue_root_Vue_["TransitionGroup"], { name: "fade" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        (!$props.keyCollapse)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", logovue_type_template_id_48b12c02_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.indexTitle), 1))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ]),
      _: 1
    })
  ]))
}
// CONCATENATED MODULE: ./packages/theme-box/src/logo.vue?vue&type=template&id=48b12c02

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/logo.vue?vue&type=script&lang=js

/* harmony default export */ var src_logovue_type_script_lang_js = ({
	name: "logo",
	props: {
		keyCollapse: {
			type: Boolean,
			default: false
		},
		logoSrc: {
			type:String,
			default(){
				return '';
			}
		},
		website: {
			type: Object,
			default() {
				return {
					indexTitle: "政务监管管理系统",
					logo: "政",
					//配置菜单的属性
					menu: {
						props: {
							label: "label",
							path: "path",
							icon: "icon",
							children: "children"
						}
					}
				};
			}
		}
	},
	data() {
		return {};
	},
	created() {},
	methods: {}
});

// CONCATENATED MODULE: ./packages/theme-box/src/logo.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-box/src/logo.vue





const src_logo_exports_ = /*#__PURE__*/exportHelper_default()(src_logovue_type_script_lang_js, [['render',logovue_type_template_id_48b12c02_render]])

/* harmony default export */ var src_logo = (src_logo_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/sidebar/sidebarItem.vue?vue&type=template&id=7c5b5234


const sidebarItemvue_type_template_id_7c5b5234_hoisted_1 = {
  class: "menu-wrapper",
  style: {"width":"260px","background":"#0C2B8E"}
}
const sidebarItemvue_type_template_id_7c5b5234_hoisted_2 = ["src"]
const sidebarItemvue_type_template_id_7c5b5234_hoisted_3 = ["src"]
const sidebarItemvue_type_template_id_7c5b5234_hoisted_4 = ["src"]
const sidebarItemvue_type_template_id_7c5b5234_hoisted_5 = ["src"]

function sidebarItemvue_type_template_id_7c5b5234_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_menu_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-menu-item")
  const _component_sidebar_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebar-item", true)
  const _component_el_sub_menu = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-sub-menu")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", sidebarItemvue_type_template_id_7c5b5234_hoisted_1, [
    (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.menu, (item) => {
      return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, [
        ($options.validatenull(item[$options.childrenKey]) && $options.vaildRoles(item))
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_menu_item, {
              index: item[$options.pathKey],
              onClick: $event => ($options.open(item)),
              key: item[$options.labelKey],
              class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({ 'is-active': $options.vaildAvtive(item) })
            }, {
              title: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$options.labelKey]), 1)
              ]),
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                ($props.type === 'tool')
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("i", {
                      key: 0,
                      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])($options.vaildAvtive(item) ? 'el-icon-check' : 'el-icon-circle-plus-outline')
                    }, null, 2))
                  : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("i", {
                      key: 1,
                      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(item[$options.iconKey])
                    }, null, 2)),
                (item[$options.iconKey])
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                      key: 2,
                      src: item[$options.iconKey],
                      class: "icon"
                    }, null, 8, sidebarItemvue_type_template_id_7c5b5234_hoisted_2))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                (item[$options.iconKey])
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                      key: 3,
                      src: $options.dynamicIcon(item[$options.iconKey]),
                      class: "icon_sel"
                    }, null, 8, sidebarItemvue_type_template_id_7c5b5234_hoisted_3))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
              ]),
              _: 2
            }, 1032, ["index", "onClick", "class"]))
          : (!$options.validatenull(item[$options.childrenKey]) && $options.vaildRoles(item))
            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_sub_menu, {
                index: item[$options.pathKey],
                key: item[$options.labelKey]
              }, {
                title: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
                    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(item[$options.iconKey])
                  }, null, 2),
                  (item[$options.iconKey])
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                        key: 0,
                        src: item[$options.iconKey],
                        class: "icon"
                      }, null, 8, sidebarItemvue_type_template_id_7c5b5234_hoisted_4))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                  (item[$options.iconKey])
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                        key: 1,
                        src: $options.dynamicIcon(item[$options.iconKey]),
                        class: "icon_sel"
                      }, null, 8, sidebarItemvue_type_template_id_7c5b5234_hoisted_5))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
                    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({ 'el-menu--display': $props.collapse && $props.first })
                  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$options.labelKey]), 3)
                ]),
                default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(item[$options.childrenKey], (child, cindex) => {
                    return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_sidebar_item, {
                      menu: [child],
                      key: cindex,
                      props: $props.props,
                      screen: $props.screen,
                      collapse: $props.collapse,
                      onSetCollapse: $options.setCollapse,
                      onOpen: $options.open
                    }, null, 8, ["menu", "props", "screen", "collapse", "onSetCollapse", "onOpen"]))
                  }), 128))
                ]),
                _: 2
              }, 1032, ["index"]))
            : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ], 64))
    }), 256))
  ]))
}
// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/sidebarItem.vue?vue&type=template&id=7c5b5234

// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/config.js
/* eslint-disable semi */
/* eslint-disable eol-last */
/* harmony default export */ var sidebar_config = ({
  propsDefault: {
    label: 'label',
    path: 'path',
    icon: 'icon',
    children: 'children'
  }
});
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/sidebar/sidebarItem.vue?vue&type=script&lang=js



let sidebarItemvue_type_script_lang_js_toRouter;
let sidebarItemvue_type_script_lang_js_fromRouter;
/* harmony default export */ var sidebar_sidebarItemvue_type_script_lang_js = ({
	name: "sidebarItem",
	data() {
		return {
			config: sidebar_config
		};
	},
	props: {
		menu: {
			type: Array
		},
		screen: {
			type: Number
		},
		first: {
			type: Boolean,
			default: false
		},
		props: {
			type: Object,
			default: () => {
				return {};
			}
		},
		collapse: {
			type: Boolean
		},
		nowTagValue: {
			type: String
		},
		//用于工作台编辑常用功能
		type: String,//tool
		commonMenu: Array,//已保存的常用功能
	},
	created() {},
	mounted() {},
	computed: {
		labelKey() {
			return this.props.label || this.config.propsDefault.label;
		},
		pathKey() {
			return this.props.path || this.config.propsDefault.path;
		},
		iconKey() {
			return this.props.icon || this.config.propsDefault.icon;
		},
		dynamicIcon() {
			return function(path) {
				let index = path.lastIndexOf(".");
				path = path.slice(0, index) + "_1" + path.slice(index);
				return path;
			};
		},
		childrenKey() {
			return this.props.children || this.config.propsDefault.children;
		},
		openedSubMenu(){
			if(this.type !== 'tool') return null
			let menuTree = this.commonMenu,
				len = menuTree.length,
				result = [],
				hasIn = []
			while(len--){
				let target = menuTree[len]
				if(!hasIn.length){
					result.push(...this.getAllParentMenu(target))
					hasIn.push(target.path)
				}else{
					//如果路径只是最后一个单词不一样，不需要再次遍历
					let neednt = hasIn.some(v => {
						let lastChild = /\/\w+$/
						return v.replace(lastChild, '') === target.path.replace(lastChild, '')
					})
					if(!neednt){
						result.push(...this.getAllParentMenu(target))
						hasIn.push(target.path)
					}
				}
			}
			return Array.from(new Set(result))
		}
	},
	watch: {
		// 利用watch方法检测路由变化：
		$route: {
			handler: function(val, oldVal) {
				sidebarItemvue_type_script_lang_js_toRouter = val;
				if (this.isInMenu(oldVal)) {
					sidebarItemvue_type_script_lang_js_fromRouter = oldVal;
				}
			},
			// 深度观察监听
			deep: true
		}
	},
	methods: {
		// 指定路由检验是否在菜单中存在
		isInMenu(router) {
			let result = 0;
			this.menu.forEach(obj => {
				result += this.checkMenu(obj, router) ? 0 : 1;
			});
			return result == 0 ? false : true;
		},
		checkMenu(obj, router) {
			if (!router || obj.path == router.path) {
				return false;
			} else {
				let result = 0;
				obj.children.forEach(obj => {
					result += this.checkMenu(obj, router) ? 0 : 1;
				});
				return result == 0 ? true : false;
			}
		},
		vaildAvtive(item) {
			let customize = false;
			if (
				sidebarItemvue_type_script_lang_js_fromRouter &&
				!this.isInMenu(sidebarItemvue_type_script_lang_js_toRouter) &&
				sidebarItemvue_type_script_lang_js_fromRouter.path == item[this.pathKey]
			) {
				customize = true;
			}
			const groupFlag = (item["group"] || []).some(ele =>
				this.$route ? this.$route.path.includes(ele) : false
			);
			return (
				this.nowTagValue === item[this.pathKey] ||
				groupFlag ||
				customize
			);
		},
		vaildRoles(item) {
			return true;
		},
		validatenull(val) {
			return validate_validatenull(val);
		},
		setCollapse() {
			this.$emit('setCollapse');
			// this.$parent.setCollapse();
		},
		open(item) {
			if (this.screen <= 1) this.setCollapse();
			this.$emit("open", item);
		},
		getAllParentMenu(nodeMenu){
			let allMenu = this.menu,
				result = []
			function getSubMenu(menuList){
				for(let i = 0, l = menuList.length; i < l; i++){
					let currentMenu = menuList[i]
					if(nodeMenu.path.startsWith(currentMenu.path)){
						result.push(menuList[i])
						break
					}
				}
			}
			let lastMenu
			while(!result.length || (lastMenu = result[result.length - 1].children).length){
				//result为空，或者还存在子路径
				getSubMenu(lastMenu)
			}
			return result.slice(0, result.length - 1)
		}
	}
});

// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/sidebarItem.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/sidebarItem.vue





const sidebar_sidebarItem_exports_ = /*#__PURE__*/exportHelper_default()(sidebar_sidebarItemvue_type_script_lang_js, [['render',sidebarItemvue_type_template_id_7c5b5234_render]])

/* harmony default export */ var sidebar_sidebarItem = (sidebar_sidebarItem_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/sidebar/board.vue?vue&type=template&id=4e05d49a


const boardvue_type_template_id_4e05d49a_hoisted_1 = { class: "ir-sidebar__aboard" }
const boardvue_type_template_id_4e05d49a_hoisted_2 = { class: "ir-sidebar__aboard-header" }
const boardvue_type_template_id_4e05d49a_hoisted_3 = { class: "ir-sidebar__aboard-sub" }
const boardvue_type_template_id_4e05d49a_hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", { class: "el-icon-arrow-left" }, null, -1)
const boardvue_type_template_id_4e05d49a_hoisted_5 = [
  boardvue_type_template_id_4e05d49a_hoisted_4
]
const boardvue_type_template_id_4e05d49a_hoisted_6 = { class: "ir-sidebar__aboard-files" }
const boardvue_type_template_id_4e05d49a_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, "附件下载：", -1)
const boardvue_type_template_id_4e05d49a_hoisted_8 = { key: 0 }
const boardvue_type_template_id_4e05d49a_hoisted_9 = ["href", "download"]

function boardvue_type_template_id_4e05d49a_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_image = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-image")

  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", boardvue_type_template_id_4e05d49a_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", boardvue_type_template_id_4e05d49a_hoisted_2, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.anno[$props.props.title]), 1),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", boardvue_type_template_id_4e05d49a_hoisted_3, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, "类型：" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.anno[$props.props.type]), 1),
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, "发布人：" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.anno[$props.props.releaser]), 1),
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, "发布时间：" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.anno[$props.props.releaseT]), 1)
      ]),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
        class: "back",
        onClick: _cache[0] || (_cache[0] = (...args) => ($options.closeBoard && $options.closeBoard(...args)))
      }, boardvue_type_template_id_4e05d49a_hoisted_5)
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("article", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.anno[$props.props.content]), 1),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", boardvue_type_template_id_4e05d49a_hoisted_6, [
      boardvue_type_template_id_4e05d49a_hoisted_7,
      ($props.anno[$props.props.files])
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", boardvue_type_template_id_4e05d49a_hoisted_8, [
            (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.anno[$props.props.files], (file) => {
              return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
                key: file.unid || file.id
              }, [
                (file[$props.props.fileThumb])
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_image, {
                      key: 0,
                      src: file[$props.props.fileThumb]
                    }, null, 8, ["src"]))
                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
                  href: file[$props.props.filePath] || void(0),
                  download: file[$props.props.fileName],
                  target: "_blank"
                }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(file[$props.props.fileName]), 9, boardvue_type_template_id_4e05d49a_hoisted_9)
              ]))
            }), 128))
          ]))
        : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
    ])
  ], 512)), [
    [external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], $options.isShow]
  ])
}
// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/board.vue?vue&type=template&id=4e05d49a

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/sidebar/board.vue?vue&type=script&lang=js

/* harmony default export */ var boardvue_type_script_lang_js = ({
    props: {
        visible: Boolean,
        anno: Object,//通知公告
        props: Object,//自定义的配置选项
    },
    computed: {
        isShow: {
            get(){
                return this.visible
            },
            set(val){
                this.$emit('update:visible', val)
            }
        }
    },
    methods: {
        download(file){
            // eslint-disable-next-line no-unused-vars
            let ael = document.createElement('a')
            // eslint-disable-next-line no-undef
            a.download = file[this.props.fileName]
            // eslint-disable-next-line no-undef
            a.target = '_blank'
            // eslint-disable-next-line no-undef
            a.href = file[this.props.filePath]
            // eslint-disable-next-line no-undef
            a.click()
        },
        closeBoard(){
            this.isShow = false
        }
    }
});

// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/board.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/board.vue





const board_exports_ = /*#__PURE__*/exportHelper_default()(boardvue_type_script_lang_js, [['render',boardvue_type_template_id_4e05d49a_render]])

/* harmony default export */ var board = (board_exports_);
// CONCATENATED MODULE: ./node_modules/throttle-debounce/esm/index.js
/* eslint-disable no-undefined,no-param-reassign,no-shadow */

/**
 * Throttle execution of a function. Especially useful for rate limiting
 * execution of handlers on events like resize and scroll.
 *
 * @param  {number}    delay -          A zero-or-greater delay in milliseconds. For event callbacks, values around 100 or 250 (or even higher) are most useful.
 * @param  {boolean}   [noTrailing] -   Optional, defaults to false. If noTrailing is true, callback will only execute every `delay` milliseconds while the
 *                                    throttled-function is being called. If noTrailing is false or unspecified, callback will be executed one final time
 *                                    after the last throttled-function call. (After the throttled-function has not been called for `delay` milliseconds,
 *                                    the internal counter is reset).
 * @param  {Function}  callback -       A function to be executed after delay milliseconds. The `this` context and all arguments are passed through, as-is,
 *                                    to `callback` when the throttled-function is executed.
 * @param  {boolean}   [debounceMode] - If `debounceMode` is true (at begin), schedule `clear` to execute after `delay` ms. If `debounceMode` is false (at end),
 *                                    schedule `callback` to execute after `delay` ms.
 *
 * @returns {Function}  A new, throttled, function.
 */
function throttle (delay, noTrailing, callback, debounceMode) {
  /*
   * After wrapper has stopped being called, this timeout ensures that
   * `callback` is executed at the proper times in `throttle` and `end`
   * debounce modes.
   */
  var timeoutID;
  var cancelled = false; // Keep track of the last time `callback` was executed.

  var lastExec = 0; // Function to clear existing timeout

  function clearExistingTimeout() {
    if (timeoutID) {
      clearTimeout(timeoutID);
    }
  } // Function to cancel next exec


  function cancel() {
    clearExistingTimeout();
    cancelled = true;
  } // `noTrailing` defaults to falsy.


  if (typeof noTrailing !== 'boolean') {
    debounceMode = callback;
    callback = noTrailing;
    noTrailing = undefined;
  }
  /*
   * The `wrapper` function encapsulates all of the throttling / debouncing
   * functionality and when executed will limit the rate at which `callback`
   * is executed.
   */


  function wrapper() {
    for (var _len = arguments.length, arguments_ = new Array(_len), _key = 0; _key < _len; _key++) {
      arguments_[_key] = arguments[_key];
    }

    var self = this;
    var elapsed = Date.now() - lastExec;

    if (cancelled) {
      return;
    } // Execute `callback` and update the `lastExec` timestamp.


    function exec() {
      lastExec = Date.now();
      callback.apply(self, arguments_);
    }
    /*
     * If `debounceMode` is true (at begin) this is used to clear the flag
     * to allow future `callback` executions.
     */


    function clear() {
      timeoutID = undefined;
    }

    if (debounceMode && !timeoutID) {
      /*
       * Since `wrapper` is being called for the first time and
       * `debounceMode` is true (at begin), execute `callback`.
       */
      exec();
    }

    clearExistingTimeout();

    if (debounceMode === undefined && elapsed > delay) {
      /*
       * In throttle mode, if `delay` time has been exceeded, execute
       * `callback`.
       */
      exec();
    } else if (noTrailing !== true) {
      /*
       * In trailing throttle mode, since `delay` time has not been
       * exceeded, schedule `callback` to execute `delay` ms after most
       * recent execution.
       *
       * If `debounceMode` is true (at begin), schedule `clear` to execute
       * after `delay` ms.
       *
       * If `debounceMode` is false (at end), schedule `callback` to
       * execute after `delay` ms.
       */
      timeoutID = setTimeout(debounceMode ? clear : exec, debounceMode === undefined ? delay - elapsed : delay);
    }
  }

  wrapper.cancel = cancel; // Return the wrapper function.

  return wrapper;
}

/* eslint-disable no-undefined */
/**
 * Debounce execution of a function. Debouncing, unlike throttling,
 * guarantees that a function is only executed a single time, either at the
 * very beginning of a series of calls, or at the very end.
 *
 * @param  {number}   delay -         A zero-or-greater delay in milliseconds. For event callbacks, values around 100 or 250 (or even higher) are most useful.
 * @param  {boolean}  [atBegin] -     Optional, defaults to false. If atBegin is false or unspecified, callback will only be executed `delay` milliseconds
 *                                  after the last debounced-function call. If atBegin is true, callback will be executed only at the first debounced-function call.
 *                                  (After the throttled-function has not been called for `delay` milliseconds, the internal counter is reset).
 * @param  {Function} callback -      A function to be executed after delay milliseconds. The `this` context and all arguments are passed through, as-is,
 *                                  to `callback` when the debounced-function is executed.
 *
 * @returns {Function} A new, debounced function.
 */

function debounce (delay, atBegin, callback) {
  return callback === undefined ? throttle(delay, atBegin, false) : throttle(delay, callback, atBegin !== false);
}


//# sourceMappingURL=index.js.map

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/sidebar/index.vue?vue&type=script&lang=js






/* harmony default export */ var src_sidebarvue_type_script_lang_js = ({
    name: "sidebar",
    components: {sidebarItem: sidebar_sidebarItem, logo: src_logo, aBoard: board},
    props: {
        uniqueOpened: {
            type: Boolean,
            default() {
                return false
            }
        },
        isCollapse: {
            type: Boolean,
            default: false
        },
        screen: {
            type: Number,
            default: 2
        },
        website: {
            type: Object,
            default() {
                return {
                    indexTitle: "政务监管管理系统",
                    logo: "政",
                    //配置菜单的属性
                    menu: {
                        props: {
                            label: "label",
                            path: "path",
                            icon: "icon",
                            children: "children"
                        }
                    }
                };
            }
        },
        nowTagValue: {
            type: String
        },
        menu: {
            type: Array,
            default() {
                return [];
            }
        },
        logoSrc: {
            type: String,
            default() {
                return '';
            }
        },
        commonlyUsed: {
            type: Array,
            default() {
                return [];
            }
        },//已保存的常用功能
        headInfo: Object,
        badges: Array,//待办和公告条数
        mode: String,//work:工作台模式  tradition:传统模式
        listLoad: Function,
        commonLimit: Number,//常用功能最多添加几条
        previewCount: Number,//预览-系统公告的前几条，默认使用listLoad获取的通知公告，previewList有值时无效
        previewList: Array,//预览-系统公告列表
        noticeAnnoProps: Object,
    },
    directives: {
        infinite: {
            inserted(el, binding) {
                let cb = binding.value, onScroll, observer
                const _toString = Object.prototype.toString
                const handleScroll = (mt) => {
                    let scrollBottom = el.scrollHeight - el.scrollTop - el.clientHeight
                    if (el.scrollHeight <= el.clientHeight || scrollBottom <= 10) {
                        if (_toString.call(mt) === '[object Event]') {
                            cb()
                        } else if (el.getAttribute(mt[0].attributeName) === 'noticea') {
                            cb()
                            observer.disconnect()
                            observer = null
                        }
                    } else if (observer) {
                        observer.disconnect()
                        observer = null
                    }
                }
                onScroll = throttle(200, handleScroll)
                el.LwInfinite = {onScroll}
                el.addEventListener('scroll', onScroll)

                if (el.scrollHeight <= 0) {
                    observer = new MutationObserver(onScroll);
                    observer.observe(el, {attributeFilter: ['infinite-show']});
                    cb()
                }
            },
            unbind(el) {
                let {onScroll} = el.LwInfinite
                el.removeEventListener('scroll', onscroll)
            }
        }
    },
    filters: {
        ellipsis(value) {
            if (typeof value === 'string') {
                if (value.length > 8) {
                    return value.substring(0, 7) + '...'
                }
                return value
            }
        }
    },
    data() {
        const modeMap = {
            tradition: 'menu',
            work: 'form'
        }
        return {
            // temp:this.isCollapse,
            keyCollapse: false,
            working: false,
            reading: false,
            menuOrForm: modeMap[this.mode],
            showMidify: false,
            commonlyUsedCopy: [],
            resize: 0,
            taskSlotStyle: '',
            infoSlotStyle: '',
            activePane: 'sinfo',
            sysMessage: [],
            anno: {},
            showBoard: false,
            page: {
                current: 1,
                size: 10
            },
            first: true,
            noticeLoading: false,
            tooltipState: Array(this.commonLimit).fill(true),
            dnDisabled: true,//部门信息是否需要tooltip
            rDisabled: true,//角色信息是否需要tooltip
        };
    },
    computed: {
        slotStyle() {
            let boxWidth = this.isCollapse ? 52 : 260
            return {
                width: `calc(100vw - ${boxWidth}px)`,
                height: `calc(100vh - 52px)`,
                left: `${boxWidth}px`,
                top: 0
            }
        },
        openedSubMenu() {
            let menuTree = this.commonlyUsed || [],
                len = menuTree.length,
                result = [],
                hasIn = [],
                target,
                neednt
            while (len--) {
                target = menuTree[len]
                //如果路径只是最后一个单词不一样，不需要再次遍历
                neednt = hasIn.some(v => {
                    let lastChild = /\/[\w-]+$/
                    return v.replace(lastChild, '') === target.path.replace(lastChild, '')
                })
                if (!neednt) {
                    result.push(...this.getAllParentMenu(target))
                    hasIn.push(target.path)
                }
            }
            return Array.from(new Set(result)).map(v => v.path)
        },
        commonlyUsedCopyPath() {
            return this.commonlyUsedCopy.map(v => v.path)
        },
        realPreviewList() {
            if (this.previewList && this.previewList.length > 0) {
                return this.previewList
            }
            return this.sysMessage.slice(0, this.previewCount)
        },
        realShowBoard: {
            get() {
                if (this.reading && this.showBoard) {
                    return true
                } else {
                    return false
                }
            },
            set(val) {
                this.showBoard = val
            }
        }
    },
    watch: {
        isCollapse(n) {
            let screen = this.getScreen();
            // this.temp=screen > 1 ? n : false;
            // this.keyCollapse=this.temp;
            this.keyCollapse = screen > 1 ? n : false;
        },
        reading(nv) {
            this.$emit('notice-board', nv)
        },
        working(nv) {
            this.$emit('task-board', nv)
        }
    },
    created() {
        if (this.listLoad && !this.$slots.noticeAnno) {
            let unWatch = this.$watch('activePane', val => {
                if (val === 'noticea' && this.first) {
                    this.limitedLoad().then(res => {
                        this.first = false
                        unWatch()
                    })
                }
            })
        }
    },
    mounted() {
        //我的待办和系统消息划出框的clickoutside
        const wd = this.$refs.workingDraw,
            rd = this.$refs.readingDraw,
            wt = this.$refs.workingTrigger,
            rt = this.$refs.readingTrigger,
            vm = this
        let startClick, endClick, downFn, upFn

        function mouseEventTargetNotIn(...arg) {
            for (let i = 0, l = arg.length; i < l; i++) {
                if (arg[i].contains(endClick.target) ||
                    arg[i].contains(startClick.target) ||
                    arg[i] === endClick.target ||
                    arg[i] === startClick.target) return false
            }
            return true
        }

        document.addEventListener('mousedown', downFn = e => startClick = e)
        document.addEventListener('mouseup', upFn = e => {
            if (!this.working && !this.reading) return;
            endClick = e
            if (e.target && startClick.target) {
                if (this.working && mouseEventTargetNotIn(wd, wt)) {
                    this.working = false
                }
                if (this.reading && mouseEventTargetNotIn(rd, rt, vm.$refs.aBoard.$el)) {
                    this.reading = false
                }
            }
        })
        this.$bus.on('hook:beforeDestroy', () => {
            document.removeEventListener('mousedown', downFn)
            document.removeEventListener('mouseup', upFn)
        })

        // eslint-disable-next-line no-unused-vars
        const commonlyListWatchHandle = nv => {
            this.$nextTick(this.calcCommonlyList)
        }
        if (this.commonlyUsed) {
            this.$watch('commonlyUsed', commonlyListWatchHandle)
            if (this.menuOrForm === 'form') {
                const lis = this.$el.querySelectorAll('.ability li')
                for (let i = 0, l = lis.length; i < l; i++) {
                    if (lis[i]) {
                        this.tooltipState[String(i)] = lis[i].scrollWidth <= lis[i].clientWidth
                        // this.$set(this.tooltipState, String(i), lis[i].scrollWidth <= lis[i].clientWidth)
                    }
                }
            } else {
                const mfUnWatch = this.$watch('menuOrForm', nv => {
                    if (nv === 'form') {
                        commonlyListWatchHandle()
                        mfUnWatch()
                    }
                })
            }
        } else {
            this.$watch('commonlyUsedCopy', commonlyListWatchHandle)
        }

        this.calcInfoDisable()

        let resizeCB
        window.addEventListener('resize', resizeCB = () => {
            this.calcCommonlyList()
            this.calcInfoDisable()
        })
        this.$bus.on('hook:beforeDestroy', () => {
            window.removeEventListener('resize', resizeCB)
        })
    },
    methods: {
        //常用列表tooltip是否生效计算
        calcCommonlyList() {
            const lis = this.$el.querySelectorAll('.ability li')
            for (let i = 0, l = lis.length; i < l; i++) {
                if (lis[i]) {
                    this.tooltipState[String(i)] = lis[i].scrollWidth <= lis[i].clientWidth
                    // this.$set(this.tooltipState, String(i), lis[i].scrollWidth <= lis[i].clientWidth)
                }
            }
        },
        //计算部门信息、角色信息是否需要用到tooltip
        calcInfoDisable() {
            let dn = this.$refs.deptName,
                r = this.$refs.role
            if (this.headInfo) {
                if (this.headInfo.deptName && dn) {
                    this.dnDisabled = dn.scrollWidth <= dn.offsetWidth
                }
                if (this.headInfo.role && r) {
                    this.rDisabled = r.scrollWidth <= r.offsetWidth
                }
            }
        },
        setCollapse() {
            // this.$parent.isCollapse=!this.$parent.isCollapse;
            // this.$emit('setCollapse')
        },
        open(item) {
            this.reading = this.working = false
            this.$emit("open", item);
        },
        getScreen: function () {
            let width = document.body.clientWidth;
            if (width >= 1200) {
                return 3; //大屏幕
            } else if (width >= 992) {
                return 2; //中屏幕
            } else if (width >= 768) {
                return 1; //小屏幕
            } else {
                return 0; //超小屏幕
            }
        },

        //新增的用于常用功能
        handleWork() {
            this.working = !this.working
            this.reading = false
        },
        handleRead() {
            this.reading = !this.reading
            this.working = false
        },
        handleSwitch(mark) {
            this.menuOrForm = mark
            if (mark === 'menu') {
                this.working = this.reading = false
            }
        },
        editCommonly() {
            if (this.commonlyUsed) {
                this.commonlyUsedCopy = this.commonlyUsed.slice(0);
            }
            this.showMidify = true
        },
        addIn(menu) {
            let {c = 'children', p = 'path', l = 'label'} = this.website.menu.props
            if (menu[c] && menu[c].length !== 0) {
                return
            }
            let index = this.commonlyUsedCopyPath.indexOf(menu[p])
            if (index > -1) {
                this.commonlyUsedCopy.splice(index, 1)
            } else {
                if (this.commonlyUsedCopy.length >= this.commonLimit) {
                    this.$message.warning('常用功能已到添加上限')
                    return
                }
                let parents = this.getAllParentMenu(menu)
                menu.parentLabel = parents.length > 0 ? parents.pop()[l] : ''
                this.commonlyUsedCopy.push(menu)
            }
        },
        handleSure() {
            console.log(this.commonlyUsedCopy)
            this.$emit('update:commonlyUsed', this.commonlyUsedCopy.slice(0))
            this.showMidify = false
        },
        sort(mark, index) {
            let _menu = this.commonlyUsedCopy.slice(0),
                targetIndex = mark === 'front' ? index - 1 : index + 1,
                menu = _menu[index]
            _menu[index] = _menu[targetIndex]
            _menu[targetIndex] = menu
            this.commonlyUsedCopy = _menu
        },
        remove(index) {
            this.commonlyUsedCopy.splice(index, 1)
        },
        getAllParentMenu(nodeMenu) {
            let allMenu = this.menu,
                result = []

            function getSubMenu(menuList) {
                for (let i = 0, l = menuList.length; i < l; i++) {
                    let currentMenu = menuList[i]
                    if (nodeMenu.path.startsWith(currentMenu.path)) {
                        result.push(currentMenu)
                        return currentMenu.children && currentMenu.children.length > 0 ? currentMenu.children : null
                    }
                }
            }

            // eslint-disable-next-line no-cond-assign,no-empty
            while (allMenu = getSubMenu(allMenu)) {
            }
            return result.slice(0, result.length - 1)
        },
        afterEnter() {
            this.taskSlotStyle = {right: '-310px'}
        },
        resetTaskSlotStyle() {
            this.taskSlotStyle = ''
        },
        closeTaskBoard() {
            this.working = false
        },
        closeReadBoard() {
            this.reading = false
        },
        infiniteLoad() {//无限滚动加载
            if (!this.listLoad) return;
            if (this.loading) return;
            this.loading = true
            let remainder = this.sysMessage.length % this.page.size,
                current,
                resolve
            if (remainder === 0) {
                this.page.current++
                resolve = (list, refresh) => {
                    this.sysMessage.push(...list)
                    this.loading = false
                }
            } else {
                resolve = (list, refresh) => {
                    this.sysMessage.splice(-remainder, remainder, ...list)
                    this.loading = false
                }
            }
            this.listLoad(resolve, this.page)
        },
        limitedLoad() {
            const vm = this
            this.noticeLoading = true
            return new Promise((resolve, reject) => {
                this.listLoad(list => {
                    this.sysMessage = Array.isArray(list) ? list : []
                    this.noticeLoading = false
                    resolve()
                    return list => vm.sysMessage = Array.isArray(list) ? list : []//返回刷新方法
                })
            })
        },
        noop() {
        },
        seeDetail(anno) {
            this.anno = anno
            this.showBoard = true
        }
    }
});

// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/index.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-box/src/sidebar/index.vue





const src_sidebar_exports_ = /*#__PURE__*/exportHelper_default()(src_sidebarvue_type_script_lang_js, [['render',sidebarvue_type_template_id_58785e4f_render]])

/* harmony default export */ var src_sidebar = (src_sidebar_exports_);
// EXTERNAL MODULE: ./node_modules/resize-observer-polyfill/dist/ResizeObserver.es.js
var ResizeObserver_es = __webpack_require__("6dd8");

// CONCATENATED MODULE: ./src/utils/resize-event.js


const isServer = typeof window === 'undefined';

/* istanbul ignore next */
const resize_event_resizeHandler = function(entries) {
  for (let entry of entries) {
    const listeners = entry.target.__resizeListeners__ || [];
    if (listeners.length) {
      listeners.forEach(fn => {
        fn();
      });
    }
  }
};

/* istanbul ignore next */
const addResizeListener = function(element, fn) {
  if (isServer) return;
  if (!element.__resizeListeners__) {
    element.__resizeListeners__ = [];
    element.__ro__ = new ResizeObserver_es["a" /* default */](resize_event_resizeHandler);
    element.__ro__.observe(element);
  }
  element.__resizeListeners__.push(fn);
};

/* istanbul ignore next */
const removeResizeListener = function(element, fn) {
  if (!element || !element.__resizeListeners__) return;
  element.__resizeListeners__.splice(element.__resizeListeners__.indexOf(fn), 1);
  if (!element.__resizeListeners__.length) {
    element.__ro__.disconnect();
  }
};

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-box/src/main.vue?vue&type=script&lang=js





/* harmony default export */ var theme_box_src_mainvue_type_script_lang_js = ({
	components: {
		top: theme_box_src_top,
		sidebar: src_sidebar
	},
	name: "IrThemeBox",
	data() {
		return {
			isCollapse: false,
			screen: 2,
			chooseTheme:{
				[this.themeOption.name]:setting_themeObj[0].name,
				[this.themeOption.className]:setting_themeObj[0].className
			},
            location:location,
            layoutMarginLeft: '0',
		};
	},
	props: {
		website: {
			type: Object,
			default() {
				return {
					
				};
			}
		},
		menu: {
			type: Array,
			default() {
				return [];
			}
		},
		breadCrumb: {
			type: Array,
			default() {
				return [
					
				];
			}
		},
		theme: {
			type: String,
			default(){
				return setting_themeObj[0].className;
			}
		},
		nowTagValue: {
			type: String
		},
		irMainPadding:{
			type: String,
			default(){
				return '24px';
			}
		},
		logoSrc: {
			type:String,
			default(){
				return '';
			}
		},
		onlyShowMainArea:{
			type:Boolean,
			default(){
				return false;
			}
		},
		themeObj:{
			type:Array,
			default(){
				return [
					setting_themeObj[0]
				]
			}
		},
		themeOption:{
			type:Object,
			default(){
				return {
					name:"name",
					className:"className"
				}
			}
		},
		uniqueOpened:{
			type:Boolean,
			default(){
				return false
			}
		},
		commonlyUsed: Array,//常用表单列表
		headInfo: {
			type: Object,
			default: () => ({})
		},
		badges: { type: Array, default: () => ([0, 0])},
		mode: {
			type: String,
			default: 'tradition'//work:工作台模式  tradition:传统模式
		},
		listLoad: Function,
		commonLimit: {
			type: Number,
			default: 6
		},
		previewCount: {//预览-系统公告的前几条，默认使用listLoad获取的通知公告，previewList有值时无效
			type: Number,
			default: 2
		},
		previewList: Array,//预览-系统公告列表
		noticeAnnoProps: {
			type: Object,
			default: () => {
				return {
					title: 'title',//公告标题
					content: 'content',//公告内容
					files: 'files',//公告附件列表
					fileName: 'fileName',//附件名称
					filePath: 'filePath',//文件下载地址
					fileThumb: 'src',//附件图标
					type: 'type',//公告类型
					releaser: 'releaser',//发布者
					releaseT: 'releaseTime',//发布时间
				}
			}
		}
	},
	computed: {
		commonlyUsedCopy: {

			get(){
				return this.commonlyUsed
			},
			set(val){
				this.$emit('update:commonlyUsed', val)
			}
		}
	},
	watch:{
		//监听主题变化赋值主题
        // eslint-disable-next-line no-unused-vars
		theme(newVal){
			this.themeObj.map((item)=>{
				if(item[this.themeOption.className] == this.theme){
					this.chooseTheme=item;
					return;
				}
			});
		},
		themeObj(newVal){
			newVal.map((item)=>{
				if(item[this.themeOption.className] == this.theme){
					this.chooseTheme=item;
					return;
				}
			});
		},
		isCollapse(nVal){
			this.$emit('collapse-change', nVal)
		}
	},
	created(){
		this.themeObj.map((item)=>{
			if(item[this.themeOption.className] == this.theme){
				this.chooseTheme=item;
				return;
			}
		});
	},
	mounted() {
		this.init();
		this.resize();
	},
	methods: {
		log(val){
			console.log(val)
		},
		//面包屑匹配
		breadMatch(bread){
			this.matchPatch(this.menu,bread)
			// this.$router.push({path:bread.path});
			return ;
		},
		matchPatch(list,bread){
			for(let item of list){
				if(item.path===bread.path){
					if(item.component){
						this.$router.push({path:bread.path});
					}else{
						return;
					}
				}else{
					if(item.children.length>0){
						this.matchPatch(item.children,bread)
					}
				}
			}
		},
		open(item) {
			this.$emit("open", item);
		},
		setCollapse(){
			this.isCollapse = !this.isCollapse;
		},
		showCollapse() {
			this.isCollapse = !this.isCollapse;
		},
		// 屏幕检测
		init() {
			this.screen = this.getScreen();
			// this.isCollapse = this.getScreen() <= 1 ? true : false;
		},
		resize() {
            // eslint-disable-next-line no-unused-vars
            const layout = this.$el.querySelector('.ir-layout'),
                    itbMunu = this.$el.querySelector('.itb-menu')
            const resizeHandler = () => {
                this.layoutMarginLeft = itbMunu.clientWidth + 'px'
            }
            addResizeListener(itbMunu, resizeHandler)
            // resizeHandler()
            let wfn
            window.addEventListener('resize', wfn = () => {
                this.isCollapse = this.getScreen() <= 1 ? true : false;
            })
            this.$bus.on('hook:beforeDestroy', () => {
                removeResizeListener(itbMunu, resizeHandler)
                window.removeEventListener('resize', wfn)
            })
		},
		getScreen: function() {
			let width = document.body.clientWidth;
			if (width >= 1200) {
				return 3; //大屏幕
			} else if (width >= 992) {
				return 2; //中屏幕
			} else if (width >= 768) {
				return 1; //小屏幕
			} else {
				return 0; //超小屏幕
			}
		},
		changeTheme(obj){
			this.$emit('changeTheme',obj);
		},
		closeTaskBoard(){
			this.$refs.sidebar.closeTaskBoard()
		},
		closeReadBoard(){
			this.$refs.sidebar.closeReadBoard()
		},
		handleTaskBoard(s){
			this.$emit('task-board', s)
		},
		handleNoticeBoard(s){
			this.$emit('notice-board', s)
		}
	}
});

// CONCATENATED MODULE: ./packages/theme-box/src/main.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-box/src/main.vue





const theme_box_src_main_exports_ = /*#__PURE__*/exportHelper_default()(theme_box_src_mainvue_type_script_lang_js, [['render',mainvue_type_template_id_d1092bf6_render]])

/* harmony default export */ var theme_box_src_main = (theme_box_src_main_exports_);
// CONCATENATED MODULE: ./packages/theme-box/index.js


/* istanbul ignore next */
theme_box_src_main.install = function(Vue) {
  Vue.component(theme_box_src_main.name, theme_box_src_main);
};

/* harmony default export */ var theme_box = (theme_box_src_main);

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/main.vue?vue&type=template&id=041d8041


const mainvue_type_template_id_041d8041_hoisted_1 = { class: "horizontal" }
const mainvue_type_template_id_041d8041_hoisted_2 = { class: "ir-header-horizontal" }
const mainvue_type_template_id_041d8041_hoisted_3 = { style: {"height":"calc( 100% - 110px)"} }
const mainvue_type_template_id_041d8041_hoisted_4 = { class: "outer-container" }
const mainvue_type_template_id_041d8041_hoisted_5 = { class: "inner-container" }
const mainvue_type_template_id_041d8041_hoisted_6 = { class: "content-horizontal" }
const mainvue_type_template_id_041d8041_hoisted_7 = { class: "ir-main-div" }

function mainvue_type_template_id_041d8041_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_topHorizontal = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("topHorizontal")
  const _component_sidebar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebar")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", mainvue_type_template_id_041d8041_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-theme-horizontal",  [$data.isCollapse?'ir--collapse':'',$data.chooseTheme[$props.themeOption.className]]])
    }, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_041d8041_hoisted_2, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_topHorizontal, {
          isRightSetting: $data.isRightSetting,
          isCollapse: $data.isCollapse,
          onChangeTheme: $options.changeTheme,
          chooseTheme: $data.chooseTheme,
          themeOption: $props.themeOption,
          themeObj: $props.themeObj,
          screen: $data.screen,
          logoSrc: $props.logoSrc,
          website: $props.website
        }, {
          topBar: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "topBarRight")
          ]),
          _: 3
        }, 8, ["isRightSetting", "isCollapse", "onChangeTheme", "chooseTheme", "themeOption", "themeObj", "screen", "logoSrc", "website"])
      ]),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["ir-newtop", {'ir-theme__hide':$props.onlyShowMainArea}])
      }, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_sidebar, {
          onOpen: $options.open,
          website: $props.website,
          isCollapse: $data.isCollapse,
          screen: $data.screen,
          menu: $props.menu,
          nowTagValue: $props.nowTagValue,
          uniqueOpened: $props.uniqueOpened,
          onSetCollapse: $options.setCollapse
        }, null, 8, ["onOpen", "website", "isCollapse", "screen", "menu", "nowTagValue", "uniqueOpened", "onSetCollapse"])
      ], 2),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_041d8041_hoisted_3, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_041d8041_hoisted_4, [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_041d8041_hoisted_5, [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_041d8041_hoisted_6, [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", mainvue_type_template_id_041d8041_hoisted_7, [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "main")
              ])
            ])
          ])
        ])
      ])
    ], 2)
  ]))
}
// CONCATENATED MODULE: ./packages/theme-horizontal/src/main.vue?vue&type=template&id=041d8041

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/top-horizontal/index.vue?vue&type=template&id=65785b81


const top_horizontalvue_type_template_id_65785b81_hoisted_1 = { class: "ir-horizontal-top" }
const top_horizontalvue_type_template_id_65785b81_hoisted_2 = { class: "top-bar__left" }
const top_horizontalvue_type_template_id_65785b81_hoisted_3 = { class: "top-bar__right" }
const top_horizontalvue_type_template_id_65785b81_hoisted_4 = { class: "top-bar__slot" }

function top_horizontalvue_type_template_id_65785b81_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_logoH = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("logoH")
  const _component_top_setting = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("top-setting")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", top_horizontalvue_type_template_id_65785b81_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_horizontalvue_type_template_id_65785b81_hoisted_2, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_logoH, {
        website: $props.website,
        logoSrc: $props.logoSrc,
        keyCollapse: $data.keyCollapse
      }, null, 8, ["website", "logoSrc", "keyCollapse"])
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_horizontalvue_type_template_id_65785b81_hoisted_3, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_horizontalvue_type_template_id_65785b81_hoisted_4, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "topBar")
      ]),
      ($props.isRightSetting)
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_top_setting, {
            key: 0,
            website: $props.website,
            themeObj: $props.themeObj,
            themeOption: $props.themeOption,
            chooseTheme: $props.chooseTheme,
            onChangeTheme: $options.changeTheme
          }, null, 8, ["website", "themeObj", "themeOption", "chooseTheme", "onChangeTheme"]))
        : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
    ])
  ]))
}
// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/index.vue?vue&type=template&id=65785b81

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/top-horizontal/top-setting.vue?vue&type=template&id=6bcc0cfa


const top_settingvue_type_template_id_6bcc0cfa_hoisted_1 = { class: "setting" }
const top_settingvue_type_template_id_6bcc0cfa_hoisted_2 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "setting__header" }, "主题设置", -1)
const top_settingvue_type_template_id_6bcc0cfa_hoisted_3 = { class: "setting__body setting__about" }
const top_settingvue_type_template_id_6bcc0cfa_hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "setting__header" }, " 设置 ", -1)
const top_settingvue_type_template_id_6bcc0cfa_hoisted_5 = { class: "setting__body setting__form theme-setting-wrap" }

function top_settingvue_type_template_id_6bcc0cfa_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_radio = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-radio")
  const _component_el_radio_group = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-radio-group")
  const _component_el_scrollbar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-scrollbar")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", top_settingvue_type_template_id_6bcc0cfa_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["setting__shade", { 'setting__shade--show': $data.isShade }]),
      onClick: _cache[0] || (_cache[0] = (...args) => ($options.close && $options.close(...args)))
    }, null, 2),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
      class: "el-icon-more setting__icon",
      onClick: _cache[1] || (_cache[1] = (...args) => ($options.open && $options.open(...args)))
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["setting__content", { 'setting__content--show': $data.box }])
    }, [
      top_settingvue_type_template_id_6bcc0cfa_hoisted_2,
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_settingvue_type_template_id_6bcc0cfa_hoisted_3, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, "当前系统：" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.indexTitle), 1)
      ]),
      top_settingvue_type_template_id_6bcc0cfa_hoisted_4,
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_scrollbar, { style: {"height":"calc(100% - 180px)"} }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", top_settingvue_type_template_id_6bcc0cfa_hoisted_5, [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_radio_group, {
              modelValue: $data.irTheme,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => (($data.irTheme) = $event)),
              onChange: _cache[3] || (_cache[3] = $event => ($options.switchTheme($data.irTheme)))
            }, {
              default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.themeObj, (item, k) => {
                  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", { key: k }, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_radio, {
                      label: item[$props.themeOption.className]
                    }, {
                      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$props.themeOption.name]), 1)
                      ]),
                      _: 2
                    }, 1032, ["label"])
                  ]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ]),
        _: 1
      })
    ], 2)
  ]))
}
// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/top-setting.vue?vue&type=template&id=6bcc0cfa

// CONCATENATED MODULE: ./packages/theme-horizontal/src/util/validate.js
/* eslint-disable eol-last */
/* eslint-disable eqeqeq */
/* eslint-disable no-mixed-spaces-and-tabs */
/**
 * 判断是否为空
 */
function util_validate_validatenull(val) {
  if (typeof val === 'boolean') {
	  return false;
  }
  if (typeof val === 'number') {
	  return false;
  }
  if (val instanceof Array) {
	  if (val.length == 0) return true;
  } else if (val instanceof Object) {
	  if (JSON.stringify(val) === '{}') return true;
  } else {
	  if (val == 'null' || val == null || val == 'undefined' || val == undefined || val == '') return true;
	  return false;
  }
  return false;
}
// CONCATENATED MODULE: ./packages/theme-horizontal/src/util/setting.js
/* eslint-disable eol-last */
/* eslint-disable semi */

const util_setting_dicData = [{
  label: '开启',
  value: 'true'
}, {
  label: '关闭',
  value: 'false'
}]
const util_setting_list = [{
  key: 'showTag',
  commit: 'SET_SHOWTAG'
}, {
  key: 'showTheme',
  commit: 'SET_SHOWTHEME'
}, {
  key: 'showColor',
  commit: 'SET_SHOWCOLOR'
}, {
  key: 'showLock',
  commit: 'SET_SHOWLOCK'
}, {
  key: 'showDebug',
  commit: 'SET_SHOWDEBUG'
}, {
  key: 'showFullScren',
  commit: 'SET_SHOWFULLSCREN'
}, {
  key: 'showCollapse',
  commit: 'SET_SHOWCOLLAPSE'
}, {
  key: 'showSearch',
  commit: 'SET_SHOWSEARCH'
}, {
  key: 'showMenu',
  commit: 'SET_SHOWMENU'
}]
const src_util_setting_option = (safe) => {
  const _safe = safe;
  return {
    submitBtn: false,
    column: [{
      label: '标签',
      prop: 'showTag',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '日志',
      prop: 'showDebug',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '主题',
      prop: 'showTheme',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '主题色',
      prop: 'showColor',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '全屏',
      prop: 'showFullScren',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '锁屏',
      prop: 'showLock',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '搜索',
      prop: 'showSearch',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '缩放',
      prop: 'showCollapse',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }, {
      label: '顶部菜单',
      prop: 'showMenu',
      type: 'switch',
      span: 24,
      dicData: util_setting_dicData,
      click: ({ column }) => {
        _safe.set(column.prop);
      }
    }]
  }
}
const util_setting_themeObj = [
  { name: '深海蓝（默认）', className: 'irThemeDefault' },
  { name: '天青蓝', className: 'irThemePlain' },
  { name: '极光蓝', className: 'irThemeLighterBlue' },
  { name: '紫罗兰', className: 'irThemeLinearGradient'}
];
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/top-horizontal/top-setting.vue?vue&type=script&lang=js



/* harmony default export */ var top_horizontal_top_settingvue_type_script_lang_js = ({
	data() {
		return {
			box: false,
			form: {},
			list: util_setting_list,
			option: src_util_setting_option(this),
			isShade: false,
			irTheme:this.chooseTheme[this.themeOption.className],
			beforTheme:this.chooseTheme[this.themeOption.className],
		};
	},
	props: {
		website: {
			type: Object,
			default() {
				return {
					indexTitle: "政务监管管理系统",
					logo: "政",
					//配置菜单的属性
					menu: {
						props: {
							label: "label",
							path: "path",
							icon: "icon",
							children: "children"
						}
					}
				};
			}
		},
		chooseTheme: {
			type: Object,
		},
		themeObj: {
			type: Array,
			default(){
				return []
			}
		},
		themeOption:{
			type:Object
		}
	},
	computed: {},
	created() {
		this.init();
	},
	watch:{
		chooseTheme(newVal){
			this.irTheme=newVal[this.themeOption.className];
			this.beforTheme=newVal[this.themeOption.className];
			this.setTheme();
		}
	},
	mounted(){
		this.setTheme();
	},
	methods: {
		setTheme(){
			let ele = document.querySelector('.ir-theme-horizontal');
			ele.classList.remove(this.beforTheme);
			ele.classList.add(this.chooseTheme[this.themeOption.className]);
		},
		switchTheme(theme) {
			let obj = {};
			for(let item of this.themeObj){
				if(item[this.themeOption.className] == theme){
					obj=item;
					break;
				}
			}
			let ele = document.querySelector('.ir-theme-horizontal');
			ele.classList.remove(this.beforTheme);
			ele.classList.add(theme);
			this.beforTheme=theme;
			//通知父级发生主题改变
			this.$emit('changeTheme',obj);
		},
		close() {
			this.box = false;
			this.isShade = false;
		},
		set(key) {
			const ele = this.find(key);
			// this.$store.commit(ele.commit, eval(this.form[ele.key]));
		},
		find(key) {
			return this.list.filter(ele => ele.key === key)[0];
		},
		init() {
			this.list.forEach(ele => {
				this.form[ele.key] = util_validate_validatenull(this[ele.key])
					? "true"
					: this[ele.key] + "";
				this.set(ele.key);
			});
		},
		open() {
			if(this.isIe() ==-1 || this.isIe() =='edge'){
				this.box = true;
				this.isShade = true;
			}else{
				this.$message.info('当前功能不支持ie浏览器')
			}
		},
		isIe(){
            var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串  
            var isIE = userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1; //判断是否IE<11浏览器  
            var isEdge = userAgent.indexOf("Edge") > -1 && !isIE; //判断是否IE的Edge浏览器  
            var isIE11 = userAgent.indexOf('Trident') > -1 && userAgent.indexOf("rv:11.0") > -1;
            if(isIE) {
                var reIE = new RegExp("MSIE (\\d+\\.\\d+);");
                reIE.test(userAgent);
                var fIEVersion = parseFloat(RegExp["$1"]);
                if(fIEVersion == 7) {
                    return 7;
                } else if(fIEVersion == 8) {
                    return 8;
                } else if(fIEVersion == 9) {
                    return 9;
                } else if(fIEVersion == 10) {
                    return 10;
                } else {
                    return 6;//IE版本<=7
                }   

            } else if(isEdge) {
                return 'edge';//edge
            } else if(isIE11) {
                return 11; //IE11  
            }else{
                return -1;//不是ie浏览器
            }

		}
	}
});

// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/top-setting.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/top-setting.vue





const top_horizontal_top_setting_exports_ = /*#__PURE__*/exportHelper_default()(top_horizontal_top_settingvue_type_script_lang_js, [['render',top_settingvue_type_template_id_6bcc0cfa_render]])

/* harmony default export */ var top_horizontal_top_setting = (top_horizontal_top_setting_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/top-horizontal/logoHorizontal.vue?vue&type=template&id=7c44ef38


const logoHorizontalvue_type_template_id_7c44ef38_hoisted_1 = { class: "ir-logo-horizontal" }
const logoHorizontalvue_type_template_id_7c44ef38_hoisted_2 = { class: "ir-logo_img" }
const logoHorizontalvue_type_template_id_7c44ef38_hoisted_3 = ["src"]
const logoHorizontalvue_type_template_id_7c44ef38_hoisted_4 = {
  class: "ir-logo_subtitle",
  key: "0"
}
const logoHorizontalvue_type_template_id_7c44ef38_hoisted_5 = {
  class: "ir-logo_title",
  key: "1"
}

function logoHorizontalvue_type_template_id_7c44ef38_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", logoHorizontalvue_type_template_id_7c44ef38_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", logoHorizontalvue_type_template_id_7c44ef38_hoisted_2, [
      ($props.logoSrc)
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
            key: 0,
            width: "26",
            height: "26",
            src: $props.logoSrc,
            alt: "logo"
          }, null, 8, logoHorizontalvue_type_template_id_7c44ef38_hoisted_3))
        : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Transition"], { name: "fade" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        ($props.keyCollapse)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", logoHorizontalvue_type_template_id_7c44ef38_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.logo), 1))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ]),
      _: 1
    }),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(external_commonjs_vue_commonjs2_vue_root_Vue_["TransitionGroup"], { name: "fade" }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        (!$props.keyCollapse)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", logoHorizontalvue_type_template_id_7c44ef38_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.website.indexTitle), 1))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ]),
      _: 1
    })
  ]))
}
// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/logoHorizontal.vue?vue&type=template&id=7c44ef38

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/top-horizontal/logoHorizontal.vue?vue&type=script&lang=js

/* harmony default export */ var logoHorizontalvue_type_script_lang_js = ({
	name: "logoH",
	props: {
		keyCollapse: {
			type: Boolean,
			default: false
		},
		logoSrc: {
			type:String,
			default(){
				return '';
			}
		},
		website: {
			type: Object,
			default() {
				return {
					indexTitle: "政务监管管理系统",
					logo: "政",
					//配置菜单的属性
					menu: {
						props: {
							label: "label",
							path: "path",
							icon: "icon",
							children: "children"
						}
					}
				};
			}
		}
	},
	data() {
		return {};
	},
	created() {},
	methods: {}
});

// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/logoHorizontal.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/logoHorizontal.vue





const logoHorizontal_exports_ = /*#__PURE__*/exportHelper_default()(logoHorizontalvue_type_script_lang_js, [['render',logoHorizontalvue_type_template_id_7c44ef38_render]])

/* harmony default export */ var logoHorizontal = (logoHorizontal_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/top-horizontal/index.vue?vue&type=script&lang=js

    
    

    /* harmony default export */ var top_horizontalvue_type_script_lang_js = ({
        name: "topHorizontal",
        data() {
            return {
                keyCollapse: this.isCollapse
            };
        },
        filters: {},
        components: {
            topSetting: top_horizontal_top_setting, logoH: logoHorizontal
        },
        props: {
            isRightSetting: {
                type: Boolean,
                default: false
            },
            isCollapse: {
                type: Boolean,
                default: false
            },
            screen: {
                type: Number,
                default: 2
            },
            logoSrc: {
                type: String,
                default() {
                    return '';
                }
            },
            website: {
                type: Object,
                default() {
                    return {
                        indexTitle: "政务监管管理系统",
                        logo: "政",
                        //配置菜单的属性
                        menu: {
                            props: {
                                label: "label",
                                path: "path",
                                icon: "icon",
                                children: "children"
                            }
                        }
                    };
                }
            },
            themeObj: {
                type: Array,
                default() {
                    return []
                }
            },
            chooseTheme: {
                type: Object,
            },
            themeOption: {
                type: Object
            }
        },
        created() {
        },
        mounted() {
        },
        methods: {
            setCollapse() {
                this.$parent.showCollapse();
            },
            //通知父级主题改变
            changeTheme(obj) {
                this.$emit('changeTheme', obj);
            }
        }
    });

// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/index.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-horizontal/src/top-horizontal/index.vue





const top_horizontal_exports_ = /*#__PURE__*/exportHelper_default()(top_horizontalvue_type_script_lang_js, [['render',top_horizontalvue_type_template_id_65785b81_render]])

/* harmony default export */ var top_horizontal = (top_horizontal_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/sidebar/index.vue?vue&type=template&id=04787b8a


const sidebarvue_type_template_id_04787b8a_hoisted_1 = { class: "ir-sidebar-horizontal" }

function sidebarvue_type_template_id_04787b8a_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_sidebar_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebar-item")
  const _component_el_menu = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-menu")
  const _component_el_scrollbar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-scrollbar")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", sidebarvue_type_template_id_04787b8a_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_scrollbar, {
      style: {"height":"100%"},
      class: "ir-menu-sidebar-container"
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_el_menu, {
          "unique-opened": $props.uniqueOpened,
          "default-active": $props.nowTagValue,
          mode: "horizontal",
          "show-timeout": 200,
          collapse: $data.keyCollapse
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_sidebar_item, {
              onSetCollapse: $options.setCollapse,
              menu: $props.menu,
              first: "",
              onOpen: $options.open,
              screen: $props.screen,
              props: $props.website.menu.props,
              collapse: $data.keyCollapse
            }, null, 8, ["onSetCollapse", "menu", "onOpen", "screen", "props", "collapse"])
          ]),
          _: 1
        }, 8, ["unique-opened", "default-active", "collapse"])
      ]),
      _: 1
    })
  ]))
}
// CONCATENATED MODULE: ./packages/theme-horizontal/src/sidebar/index.vue?vue&type=template&id=04787b8a

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/sidebar/sidebarHorizontalItem.vue?vue&type=template&id=87b31328


const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_1 = { class: "menu-wrapper" }
const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_2 = { style: {"display":"flex","align-items":"center"} }
const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_3 = ["src"]
const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_4 = ["src"]
const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_5 = { style: {"display":"flex","align-items":"center"} }
const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_6 = ["src"]
const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_7 = ["src"]
const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_8 = { style: {"display":"flex","align-items":"center"} }
const sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_9 = ["src"]

function sidebarHorizontalItemvue_type_template_id_87b31328_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_menu_item = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-menu-item")
  const _component_sidebarHorizontalItem = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("sidebarHorizontalItem", true)
  const _component_el_sub_menu = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("el-sub-menu")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_1, [
    (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.menu, (item) => {
      return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, [
        ($options.validatenull(item[$options.childrenKey]) && $options.vaildRoles(item))
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_menu_item, {
              index: item[$options.pathKey],
              onClick: $event => ($options.open(item)),
              key: item[$options.labelKey],
              class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({ 'is-active': $options.vaildAvtive(item) })
            }, {
              title: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_2, [
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
                    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(item[$options.iconKey])
                  }, null, 2),
                  (item[$options.iconKey])
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                        key: 0,
                        src: item[$options.iconKey],
                        class: "icon",
                        alt: "",
                        width: "16",
                        height: "16",
                        style: {"margin-right":"8px"}
                      }, null, 8, sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_3))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                  (item[$options.iconKey])
                    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                        key: 1,
                        src: $options.dynamicIcon(item[$options.iconKey]),
                        class: "icon_sel",
                        alt: "",
                        width: "16",
                        height: "16",
                        style: {"margin-right":"8px"}
                      }, null, 8, sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_4))
                    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$options.labelKey]), 1)
                ])
              ]),
              _: 2
            }, 1032, ["index", "onClick", "class"]))
          : (!$options.validatenull(item[$options.childrenKey]) && $options.vaildRoles(item))
            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_sub_menu, {
                index: item[$options.pathKey],
                key: item[$options.labelKey]
              }, {
                title: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_5, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
                      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(item[$options.iconKey])
                    }, null, 2),
                    (item[$options.iconKey])
                      ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                          key: 0,
                          src: item[$options.iconKey],
                          class: "icon",
                          alt: "",
                          width: "16",
                          height: "16",
                          style: {"margin-right":"8px"}
                        }, null, 8, sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_6))
                      : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                    (item[$options.iconKey])
                      ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                          key: 1,
                          src: $options.dynamicIcon(item[$options.iconKey]),
                          class: "icon_sel",
                          alt: "",
                          width: "16",
                          height: "16",
                          style: {"margin-right":"8px"}
                        }, null, 8, sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_7))
                      : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
                      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({ 'el-menu--display': $props.collapse && $props.first })
                    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item[$options.labelKey]), 3)
                  ])
                ]),
                default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                  (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(item[$options.childrenKey], (child, cindex) => {
                    return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, [
                      ($options.validatenull(child[$options.childrenKey]))
                        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_el_menu_item, {
                            index: child[$options.pathKey],
                            onClick: $event => ($options.open(child)),
                            class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({ 'is-active': $options.vaildAvtive(child) }),
                            key: child[$options.labelKey]
                          }, {
                            title: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
                              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_8, [
                                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("i", {
                                  class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(child[$options.iconKey])
                                }, null, 2),
                                (child[$options.iconKey])
                                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
                                      key: 0,
                                      src: child[$options.iconKey],
                                      alt: "",
                                      width: "16",
                                      height: "16",
                                      style: {"margin-right":"8px"}
                                    }, null, 8, sidebarHorizontalItemvue_type_template_id_87b31328_hoisted_9))
                                  : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
                                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(child[$options.labelKey]), 1)
                              ])
                            ]),
                            _: 2
                          }, 1032, ["index", "onClick", "class"]))
                        : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_sidebarHorizontalItem, {
                            menu: [child],
                            key: cindex,
                            props: $props.props,
                            screen: $props.screen,
                            collapse: $props.collapse,
                            onOpen: $options.open
                          }, null, 8, ["menu", "props", "screen", "collapse", "onOpen"]))
                    ], 64))
                  }), 256))
                ]),
                _: 2
              }, 1032, ["index"]))
            : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ], 64))
    }), 256))
  ]))
}
// CONCATENATED MODULE: ./packages/theme-horizontal/src/sidebar/sidebarHorizontalItem.vue?vue&type=template&id=87b31328

// CONCATENATED MODULE: ./packages/theme-horizontal/src/sidebar/config.js
/* eslint-disable semi */
/* eslint-disable eol-last */
/* harmony default export */ var src_sidebar_config = ({
  propsDefault: {
    label: 'label',
    path: 'path',
    icon: 'icon',
    children: 'children'
  }
});
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/sidebar/sidebarHorizontalItem.vue?vue&type=script&lang=js




let sidebarHorizontalItemvue_type_script_lang_js_toRouter;
let sidebarHorizontalItemvue_type_script_lang_js_fromRouter;
/* harmony default export */ var sidebarHorizontalItemvue_type_script_lang_js = ({
    name: "sidebarHorizontalItem",
    data() {
        return {
            config: src_sidebar_config
        };
    },
    props: {
        menu: {
            type: Array
        },
        screen: {
            type: Number
        },
        first: {
            type: Boolean,
            default: false
        },
        props: {
            type: Object,
            default: () => {
                return {};
            }
        },
        collapse: {
            type: Boolean
        },
        nowTagValue: {
            type: String
        }
    },
    created() {
    },
    mounted() {
    },
    computed: {
        labelKey() {
            return this.props.label || this.config.propsDefault.label;
        },
        pathKey() {
            return this.props.path || this.config.propsDefault.path;
        },
        iconKey() {
            return this.props.icon || this.config.propsDefault.icon;
        },
        dynamicIcon() {
            return function (path) {
                let index = path.lastIndexOf(".");
                path = path.slice(0, index) + "_1" + path.slice(index);
                return path;
            };
        },
        childrenKey() {
            return this.props.children || this.config.propsDefault.children;
        }
    },
    watch: {
        // 利用watch方法检测路由变化：
        $route: {
            handler: function (val, oldVal) {
                sidebarHorizontalItemvue_type_script_lang_js_toRouter = val;
                if (this.isInMenu(oldVal)) {
                    sidebarHorizontalItemvue_type_script_lang_js_fromRouter = oldVal;
                }
            },
            // 深度观察监听
            deep: true
        }
    },
    methods: {
        // 指定路由检验是否在菜单中存在
        isInMenu(router) {
            let result = 0;
            this.menu.forEach(obj => {
                result += this.checkMenu(obj, router) ? 0 : 1;
            });
            return result == 0 ? false : true;
        },
        checkMenu(obj, router) {
            if (!router || obj.path == router.path) {
                return false;
            } else {
                let result = 0;
                obj.children.forEach(obj => {
                    result += this.checkMenu(obj, router) ? 0 : 1;
                });
                return result == 0 ? true : false;
            }
        },
        vaildAvtive(item) {
            let customize = false;
            if (
                sidebarHorizontalItemvue_type_script_lang_js_fromRouter &&
                !this.isInMenu(sidebarHorizontalItemvue_type_script_lang_js_toRouter) &&
                sidebarHorizontalItemvue_type_script_lang_js_fromRouter.path == item[this.pathKey]
            ) {
                customize = true;
            }
            const groupFlag = (item["group"] || []).some(ele =>
                this.$route ? this.$route.path.includes(ele) : false
            );
            return (
                this.nowTagValue === item[this.pathKey] ||
                groupFlag ||
                customize
            );
        },
        vaildRoles(item) {
            return true;
        },
        validatenull(val) {
            return util_validate_validatenull(val);
        },
        setCollapse() {
            this.$emit('setCollapse');
            // this.$parent.setCollapse();
        },
        open(item) {
            if (this.screen <= 1) this.setCollapse();
            this.$emit("open", item);
        }
    }
});

// CONCATENATED MODULE: ./packages/theme-horizontal/src/sidebar/sidebarHorizontalItem.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-horizontal/src/sidebar/sidebarHorizontalItem.vue





const sidebarHorizontalItem_exports_ = /*#__PURE__*/exportHelper_default()(sidebarHorizontalItemvue_type_script_lang_js, [['render',sidebarHorizontalItemvue_type_template_id_87b31328_render]])

/* harmony default export */ var sidebarHorizontalItem = (sidebarHorizontalItem_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/sidebar/index.vue?vue&type=script&lang=js

    

    /* harmony default export */ var theme_horizontal_src_sidebarvue_type_script_lang_js = ({
        name: "sidebarHorizontal",
        components: {sidebarItem: sidebarHorizontalItem},
        props: {
            uniqueOpened: {
                type: Boolean,
                default() {
                    return false
                }
            },
            isCollapse: {
                type: Boolean,
                default: false
            },
            screen: {
                type: Number,
                default: 2
            },
            website: {
                type: Object,
                default() {
                    return {
                        indexTitle: "政务监管管理系统",
                        logo: "政",
                        //配置菜单的属性
                        menu: {
                            props: {
                                label: "label",
                                path: "path",
                                icon: "icon",
                                children: "children"
                            }
                        }
                    };
                }
            },
            nowTagValue: {
                type: String
            },
            menu: {
                type: Array,
                default() {
                    return [];
                }
            },
        },
        data() {
            return {
                // temp:this.isCollapse,
                keyCollapse: this.isCollapse
            };
        },
        created() {
        },
        watch: {
            isCollapse(n) {
                let screen = this.getScreen();
                // this.temp=screen > 1 ? n : false;
                // this.keyCollapse=this.temp;
                this.keyCollapse = screen > 1 ? n : false;
            }
        },
        // computed: {
        // 	keyCollapse() {
        // 		let screen=this.getScreen();
        // 		return screen > 1 ? this.temp : false;
        // 	}
        // },
        mounted() {
        },
        methods: {
            setCollapse() {
                // this.$parent.isCollapse=!this.$parent.isCollapse;
                // this.$emit('setCollapse')
            },
            open(item) {
                this.$emit("open", item);
            },
            getScreen: function () {
                let width = document.body.clientWidth;
                if (width >= 1200) {
                    return 3; //大屏幕
                } else if (width >= 992) {
                    return 2; //中屏幕
                } else if (width >= 768) {
                    return 1; //小屏幕
                } else {
                    return 0; //超小屏幕
                }
            },
        }
    });

// CONCATENATED MODULE: ./packages/theme-horizontal/src/sidebar/index.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-horizontal/src/sidebar/index.vue





const theme_horizontal_src_sidebar_exports_ = /*#__PURE__*/exportHelper_default()(theme_horizontal_src_sidebarvue_type_script_lang_js, [['render',sidebarvue_type_template_id_04787b8a_render]])

/* harmony default export */ var theme_horizontal_src_sidebar = (theme_horizontal_src_sidebar_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/theme-horizontal/src/main.vue?vue&type=script&lang=js

    
    
    

    /* harmony default export */ var theme_horizontal_src_mainvue_type_script_lang_js = ({
        components: {
            topHorizontal: top_horizontal,
            sidebar: theme_horizontal_src_sidebar
        },
        name: "IrThemeHorizontal",
        data() {
            return {
                isRightSetting: false,
                isCollapse: false,
                screen: 2,
                chooseTheme: {
                    [this.themeOption.name]: util_setting_themeObj[0].name,
                    [this.themeOption.className]: util_setting_themeObj[0].className
                },
                location: location,
            };
        },
        props: {
            website: {
                type: Object,
                default() {
                    return {};
                }
            },
            menu: {
                type: Array,
                default() {
                    return [];
                }
            },
            breadCrumb: {
                type: Array,
                default() {
                    return [];
                }
            },
            theme: {
                type: String,
                default() {
                    return util_setting_themeObj[0].className;
                }
            },
            nowTagValue: {
                type: String
            },
            irMainPadding: {
                type: String,
                default() {
                    return '24px';
                }
            },
            logoSrc: {
                type: String,
                default() {
                    return '';
                }
            },
            onlyShowMainArea: {
                type: Boolean,
                default() {
                    return false;
                }
            },
            themeObj: {
                type: Array,
                default() {
                    return [
                        util_setting_themeObj[0]
                    ]
                }
            },
            themeOption: {
                type: Object,
                default() {
                    return {
                        name: "name",
                        className: "className"
                    }
                }
            },
            uniqueOpened: {
                type: Boolean,
                default() {
                    return false
                }
            }
        },

        watch: {
            //监听主题变化赋值主题
            theme(newVal) {
                this.themeObj.map((item) => {
                    if (item[this.themeOption.className] == this.theme) {
                        this.chooseTheme = item;
                        return;
                    }
                });
            },
            themeObj(newVal) {
                newVal.map((item) => {
                    if (item[this.themeOption.className] == this.theme) {
                        this.chooseTheme = item;
                        return;
                    }
                });
            },
            isCollapse(nVal) {
                this.$emit('collapse-change', nVal)
            }
        },
        created() {
            this.themeObj.map((item) => {
                if (item[this.themeOption.className] == this.theme) {
                    this.chooseTheme = item;
                    return;
                }
            });
        },
        mounted() {
            this.init();
            this.resize();
        },
        methods: {
            //面包屑匹配
            breadMatch(bread) {
                this.matchPatch(this.menu, bread)
                // this.$router.push({path:bread.path});
                return;
            },
            matchPatch(list, bread) {
                for (let item of list) {
                    if (item.path === bread.path) {
                        if (item.component) {
                            this.$router.push({path: bread.path});
                        } else {
                            return;
                        }
                    } else {
                        if (item.children.length > 0) {
                            this.matchPatch(item.children, bread)
                        }
                    }

                }

            },
            open(item) {
                this.$emit("open", item);
            },
            setCollapse() {
                this.isCollapse = !this.isCollapse;
            },
            showCollapse() {
                this.isCollapse = !this.isCollapse;
            },
            // 屏幕检测
            init() {
                this.screen = this.getScreen();
                // this.isCollapse = this.getScreen() <= 1 ? true : false;
            },
            resize() {
                window.onresize = () => {
                    // setTimeout(() => {
                    // this.init();
                    this.isCollapse = this.getScreen() <= 1 ? true : false;
                    // }, 0);
                };
            },
            getScreen: function () {
                let width = document.body.clientWidth;
                if (width >= 1200) {
                    return 3; //大屏幕
                } else if (width >= 992) {
                    return 2; //中屏幕
                } else if (width >= 768) {
                    return 1; //小屏幕
                } else {
                    return 0; //超小屏幕
                }
            },
            changeTheme(obj) {
                this.$emit('changeTheme', obj);
            }
        }
    });

// CONCATENATED MODULE: ./packages/theme-horizontal/src/main.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/theme-horizontal/src/main.vue





const theme_horizontal_src_main_exports_ = /*#__PURE__*/exportHelper_default()(theme_horizontal_src_mainvue_type_script_lang_js, [['render',mainvue_type_template_id_041d8041_render]])

/* harmony default export */ var theme_horizontal_src_main = (theme_horizontal_src_main_exports_);
// CONCATENATED MODULE: ./packages/theme-horizontal/index.js


/* istanbul ignore next */
theme_horizontal_src_main.install = function(Vue) {
  Vue.component(theme_horizontal_src_main.name, theme_horizontal_src_main);
};

/* harmony default export */ var theme_horizontal = (theme_horizontal_src_main);

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/main.vue?vue&type=template&id=13558110


function mainvue_type_template_id_13558110_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Gantt = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Gantt")
  const _component_CNLocale = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CNLocale")
  const _component_material_theme = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("material-theme")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_material_theme, null, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CNLocale, {
        words: _ctx.locales.cn
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Gantt, {
            borders: _ctx.borders,
            cellHeight: _ctx.cellHeight,
            tasks: _ctx.data.tasks,
            links: _ctx.data.links,
            scales: _ctx.data.scales,
            columns: _ctx.data.columns,
            onEditGantt: $options.editGantt
          }, null, 8, ["borders", "cellHeight", "tasks", "links", "scales", "columns", "onEditGantt"])
        ]),
        _: 1
      }, 8, ["words"])
    ]),
    _: 1
  }))
}
// CONCATENATED MODULE: ./packages/gantt/src/main.vue?vue&type=template&id=13558110

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/Gantt.vue?vue&type=template&id=135873f3


const Ganttvue_type_template_id_135873f3_hoisted_1 = { class: "gantt-layout" }
const Ganttvue_type_template_id_135873f3_hoisted_2 = { class: "gantt-content" }
const Ganttvue_type_template_id_135873f3_hoisted_3 = {
  key: 2,
  class: "gantt-icon"
}

function Ganttvue_type_template_id_135873f3_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Grid = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Grid")
  const _component_TimeScale = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TimeScale")
  const _component_Chart = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Chart")
  const _component_Sidebar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Sidebar")
  const _component_IconButton = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("IconButton")
  const _component_Tooltip = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Tooltip")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Tooltip, {
    class: "gantt-com",
    content: $props.tooltip,
    data: $options.getTooltipData
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Ganttvue_type_template_id_135873f3_hoisted_1, [
        ($props.grid)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Grid, {
              key: 0,
              compactMode: $data.compactMode,
              width: $options.gridWidth,
              tasks: $options.renderTasks,
              columns: $data.columnsData,
              scales: $data.scalesState,
              scrollTop: _ctx.scrollTop,
              scrollDelta: _ctx.from,
              cellHeight: $props.cellHeight,
              selected: _ctx.selected,
              onAction: _ctx.action
            }, null, 8, ["compactMode", "width", "tasks", "columns", "scales", "scrollTop", "scrollDelta", "cellHeight", "selected", "onAction"]))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Ganttvue_type_template_id_135873f3_hoisted_2, [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_TimeScale, {
            scales: $data.scalesState,
            scrollLeft: _ctx.scrollLeft
          }, null, 8, ["scales", "scrollLeft"]),
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Chart, {
            drag: !$options.readOnly.noDrag,
            newLink: !$options.readOnly.noNewLink,
            markers: $options.markersData,
            tasks: $options.renderTasks,
            links: $data.linksState,
            scrollTop: _ctx.scrollTop,
            scrollLeft: _ctx.scrollLeft,
            cellWidth: $props.cellWidth,
            cellHeight: $props.cellHeight,
            fullWidth: $options.fullWidth,
            fullHeight: $options.fullHeight,
            selected: _ctx.selected,
            templates: $props.templates,
            borders: $props.borders,
            onAction: _ctx.action
          }, null, 8, ["drag", "newLink", "markers", "tasks", "links", "scrollTop", "scrollLeft", "cellWidth", "cellHeight", "fullWidth", "fullHeight", "selected", "templates", "borders", "onAction"])
        ]),
        (_ctx.details && !$options.readOnly.noEdit)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Sidebar, {
              key: 1,
              compactMode: $data.compactMode,
              taskTypes: $props.taskTypes,
              templates: $props.templates,
              task: _ctx.details,
              links: $data.linksState,
              tasksMap: $data.tasksMap,
              onAction: _ctx.action,
              onEditGantt: $options.editGantt
            }, null, 8, ["compactMode", "taskTypes", "templates", "task", "links", "tasksMap", "onAction", "onEditGantt"]))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
        ($data.compactMode && !_ctx.details)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Ganttvue_type_template_id_135873f3_hoisted_3, [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_IconButton, {
                icon: "mdi mdi-plus",
                onClick: _cache[0] || (_cache[0] = () => _ctx.action({ action: 'add-task', id: 0 }))
              })
            ]))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ])
    ]),
    _: 1
  }, 8, ["content", "data"]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/Gantt.vue?vue&type=template&id=135873f3

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/grid/Grid.vue?vue&type=template&id=e4171d2c


function Gridvue_type_template_id_e4171d2c_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_GanttHeader = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("GanttHeader")
  const _component_GanttBody = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("GanttBody")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "grid grid-com",
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ flex: `0 0 ${$options.basis}` })
  }, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_GanttHeader, {
      compactMode: $props.compactMode,
      columns: $options.cols,
      height: $props.scales.height,
      onAction: $options.action
    }, null, 8, ["compactMode", "columns", "height", "onAction"]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_GanttBody, {
      tasks: $props.tasks,
      columns: $options.cols,
      cellHeight: $props.cellHeight,
      scrollTop: $props.scrollTop,
      scrollDelta: $props.scrollDelta,
      selected: $props.selected,
      onAction: $options.action
    }, null, 8, ["tasks", "columns", "cellHeight", "scrollTop", "scrollDelta", "selected", "onAction"])
  ], 4))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Grid.vue?vue&type=template&id=e4171d2c

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/grid/Header.vue?vue&type=template&id=7bef9f52


const Headervue_type_template_id_7bef9f52_hoisted_1 = { class: "table table-com" }

function Headervue_type_template_id_7bef9f52_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Headervue_type_template_id_7bef9f52_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: "row",
      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.headerStyle)
    }, [
      (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.columns, (column) => {
        return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
          key: column.name,
          class: "cell",
          style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.cellStyle(column))
        }, [
          (column.action)
            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 0 }, [
                ($props.compactMode)
                  ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
                      key: 0,
                      class: "mdi mdi-menu",
                      onClick: _cache[0] || (_cache[0] = (...args) => ($options.toggleGrid && $options.toggleGrid(...args)))
                    }))
                  : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
                      key: 1,
                      class: "add",
                      onClick: _cache[1] || (_cache[1] = (...args) => ($options.addTask && $options.addTask(...args)))
                    }))
              ], 64))
            : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 1 }, [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($setup.t("gantt", column.label)), 1)
              ], 64))
        ], 4))
      }), 128))
    ], 4)
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Header.vue?vue&type=template&id=7bef9f52

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/locale.js
/* eslint-disable */

const LocaleContext = Symbol('WX Locale');

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/grid/Header.vue?vue&type=script&lang=js




/* harmony default export */ var Headervue_type_script_lang_js = ({
  props: ["compactMode", "columns", "height"],

  setup() {
    return { t: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["inject"])(LocaleContext).__ };
  },

  methods: {
    cellStyle(column) {
      const align = `text-align:${column.align}`;
      const width =
        column.width === "100%" ? `flex:1` : `width:${column.width}`;
      // 头部的文字需要
      if (column.padding) {
        const padding = `padding: ${column.padding}`;
        return `${width};${align};${padding}`;
      }
      return `${width};${align}`;
    },

    addTask() {
      this.$emit("action", { action: "add-task", id: 0 });
    },

    toggleGrid() {
      this.$emit("action", { action: "toggle-grid" });
    },
  },

  computed: {
    headerStyle() {
      return {
        height: this.height + "px",
      };
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Header.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Header.vue





const Header_exports_ = /*#__PURE__*/exportHelper_default()(Headervue_type_script_lang_js, [['render',Headervue_type_template_id_7bef9f52_render]])

/* harmony default export */ var Header = (Header_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/grid/Body.vue?vue&type=template&id=6f74135c


const Bodyvue_type_template_id_6f74135c_hoisted_1 = ["data-id"]
const Bodyvue_type_template_id_6f74135c_hoisted_2 = ["title"]
const Bodyvue_type_template_id_6f74135c_hoisted_3 = ["data-action"]

function Bodyvue_type_template_id_6f74135c_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "table body-com",
    ref: "node",
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ top: -($props.scrollTop - $props.scrollDelta) + 'px' }),
    onWheelPassive: _cache[0] || (_cache[0] = (...args) => ($options.wheel && $options.wheel(...args))),
    onClick: _cache[1] || (_cache[1] = (...args) => ($options.click && $options.click(...args))),
    onDblclick: _cache[2] || (_cache[2] = (...args) => ($options.dblclick && $options.dblclick(...args))),
    onTouchstart: _cache[3] || (_cache[3] = (...args) => ($options.touchStart && $options.touchStart(...args))),
    onTouchmove: _cache[4] || (_cache[4] = (...args) => ($options.touchMove && $options.touchMove(...args))),
    onTouchend: _cache[5] || (_cache[5] = (...args) => ($options.endScroll && $options.endScroll(...args)))
  }, [
    (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.tasks, (task) => {
      return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
        key: task.id,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['row', { selected: $props.selected && $props.selected.id == task.id }]),
        style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ height: $props.cellHeight + 'px' }),
        "data-id": task.id
      }, [
        (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.columns, (column) => {
          return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
            key: column.name,
            class: "cell",
            style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.cellStyle(column))
          }, [
            (column.name === 'text')
              ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
                  key: 0,
                  class: "body-content",
                  style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.contentStyle(task)),
                  title: column.template(task)
                }, [
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
                    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["icon", $options.getIcon(task)]),
                    "data-action": "toggle-task"
                  }, null, 2),
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(column.template(task)), 1)
                ], 12, Bodyvue_type_template_id_6f74135c_hoisted_2))
              : (column.action)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
                    key: 1,
                    class: "add",
                    "data-action": column.action
                  }, null, 8, Bodyvue_type_template_id_6f74135c_hoisted_3))
                : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 2 }, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(column.template(task)), 1)
                  ], 64))
          ], 4))
        }), 128))
      ], 14, Bodyvue_type_template_id_6f74135c_hoisted_1))
    }), 128))
  ], 36))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Body.vue?vue&type=template&id=6f74135c

// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/requiredArgs/index.js
function requiredArgs(required, args) {
  if (args.length < required) {
    throw new TypeError(required + ' argument' + (required > 1 ? 's' : '') + ' required, but only ' + args.length + ' present');
  }
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/toDate/index.js

/**
 * @name toDate
 * @category Common Helpers
 * @summary Convert the given argument to an instance of Date.
 *
 * @description
 * Convert the given argument to an instance of Date.
 *
 * If the argument is an instance of Date, the function returns its clone.
 *
 * If the argument is a number, it is treated as a timestamp.
 *
 * If the argument is none of the above, the function returns Invalid Date.
 *
 * **Note**: *all* Date arguments passed to any *date-fns* function is processed by `toDate`.
 *
 * @param {Date|Number} argument - the value to convert
 * @returns {Date} the parsed date in the local time zone
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // Clone the date:
 * const result = toDate(new Date(2014, 1, 11, 11, 30, 30))
 * //=> Tue Feb 11 2014 11:30:30
 *
 * @example
 * // Convert the timestamp to date:
 * const result = toDate(1392098430000)
 * //=> Tue Feb 11 2014 11:30:30
 */

function toDate(argument) {
  requiredArgs(1, arguments);
  var argStr = Object.prototype.toString.call(argument); // Clone the date

  if (argument instanceof Date || typeof argument === 'object' && argStr === '[object Date]') {
    // Prevent the date to lose the milliseconds when passed to new Date() in IE10
    return new Date(argument.getTime());
  } else if (typeof argument === 'number' || argStr === '[object Number]') {
    return new Date(argument);
  } else {
    if ((typeof argument === 'string' || argStr === '[object String]') && typeof console !== 'undefined') {
      // eslint-disable-next-line no-console
      console.warn("Starting with v2.0.0-beta.1 date-fns doesn't accept strings as date arguments. Please use `parseISO` to parse strings. See: https://git.io/fjule"); // eslint-disable-next-line no-console

      console.warn(new Error().stack);
    }

    return new Date(NaN);
  }
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInCalendarYears/index.js


/**
 * @name differenceInCalendarYears
 * @category Year Helpers
 * @summary Get the number of calendar years between the given dates.
 *
 * @description
 * Get the number of calendar years between the given dates.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of calendar years
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many calendar years are between 31 December 2013 and 11 February 2015?
 * const result = differenceInCalendarYears(
 *   new Date(2015, 1, 11),
 *   new Date(2013, 11, 31)
 * )
 * //=> 2
 */

function differenceInCalendarYears(dirtyDateLeft, dirtyDateRight) {
  requiredArgs(2, arguments);
  var dateLeft = toDate(dirtyDateLeft);
  var dateRight = toDate(dirtyDateRight);
  return dateLeft.getFullYear() - dateRight.getFullYear();
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/compareAsc/index.js


/**
 * @name compareAsc
 * @category Common Helpers
 * @summary Compare the two dates and return -1, 0 or 1.
 *
 * @description
 * Compare the two dates and return 1 if the first date is after the second,
 * -1 if the first date is before the second or 0 if dates are equal.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the first date to compare
 * @param {Date|Number} dateRight - the second date to compare
 * @returns {Number} the result of the comparison
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // Compare 11 February 1987 and 10 July 1989:
 * const result = compareAsc(new Date(1987, 1, 11), new Date(1989, 6, 10))
 * //=> -1
 *
 * @example
 * // Sort the array of dates:
 * const result = [
 *   new Date(1995, 6, 2),
 *   new Date(1987, 1, 11),
 *   new Date(1989, 6, 10)
 * ].sort(compareAsc)
 * //=> [
 * //   Wed Feb 11 1987 00:00:00,
 * //   Mon Jul 10 1989 00:00:00,
 * //   Sun Jul 02 1995 00:00:00
 * // ]
 */

function compareAsc(dirtyDateLeft, dirtyDateRight) {
  requiredArgs(2, arguments);
  var dateLeft = toDate(dirtyDateLeft);
  var dateRight = toDate(dirtyDateRight);
  var diff = dateLeft.getTime() - dateRight.getTime();

  if (diff < 0) {
    return -1;
  } else if (diff > 0) {
    return 1; // Return 0 if diff is 0; return NaN if diff is NaN
  } else {
    return diff;
  }
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInYears/index.js




/**
 * @name differenceInYears
 * @category Year Helpers
 * @summary Get the number of full years between the given dates.
 *
 * @description
 * Get the number of full years between the given dates.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of full years
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many full years are between 31 December 2013 and 11 February 2015?
 * const result = differenceInYears(new Date(2015, 1, 11), new Date(2013, 11, 31))
 * //=> 1
 */

function differenceInYears(dirtyDateLeft, dirtyDateRight) {
  requiredArgs(2, arguments);
  var dateLeft = toDate(dirtyDateLeft);
  var dateRight = toDate(dirtyDateRight);
  var sign = compareAsc(dateLeft, dateRight);
  var difference = Math.abs(differenceInCalendarYears(dateLeft, dateRight)); // Set both dates to a valid leap year for accurate comparison when dealing
  // with leap days

  dateLeft.setFullYear(1584);
  dateRight.setFullYear(1584); // Math.abs(diff in full years - diff in calendar years) === 1 if last calendar year is not full
  // If so, result must be decreased by 1 in absolute value

  var isLastYearNotFull = compareAsc(dateLeft, dateRight) === -sign;
  var result = sign * (difference - Number(isLastYearNotFull)); // Prevent negative zero

  return result === 0 ? 0 : result;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInCalendarMonths/index.js


/**
 * @name differenceInCalendarMonths
 * @category Month Helpers
 * @summary Get the number of calendar months between the given dates.
 *
 * @description
 * Get the number of calendar months between the given dates.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of calendar months
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many calendar months are between 31 January 2014 and 1 September 2014?
 * var result = differenceInCalendarMonths(
 *   new Date(2014, 8, 1),
 *   new Date(2014, 0, 31)
 * )
 * //=> 8
 */

function differenceInCalendarMonths(dirtyDateLeft, dirtyDateRight) {
  requiredArgs(2, arguments);
  var dateLeft = toDate(dirtyDateLeft);
  var dateRight = toDate(dirtyDateRight);
  var yearDiff = dateLeft.getFullYear() - dateRight.getFullYear();
  var monthDiff = dateLeft.getMonth() - dateRight.getMonth();
  return yearDiff * 12 + monthDiff;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/endOfDay/index.js


/**
 * @name endOfDay
 * @category Day Helpers
 * @summary Return the end of a day for the given date.
 *
 * @description
 * Return the end of a day for the given date.
 * The result will be in the local timezone.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the original date
 * @returns {Date} the end of a day
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // The end of a day for 2 September 2014 11:55:00:
 * const result = endOfDay(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Sep 02 2014 23:59:59.999
 */

function endOfDay(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  date.setHours(23, 59, 59, 999);
  return date;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/endOfMonth/index.js


/**
 * @name endOfMonth
 * @category Month Helpers
 * @summary Return the end of a month for the given date.
 *
 * @description
 * Return the end of a month for the given date.
 * The result will be in the local timezone.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the original date
 * @returns {Date} the end of a month
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // The end of a month for 2 September 2014 11:55:00:
 * const result = endOfMonth(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Sep 30 2014 23:59:59.999
 */

function endOfMonth(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  var month = date.getMonth();
  date.setFullYear(date.getFullYear(), month + 1, 0);
  date.setHours(23, 59, 59, 999);
  return date;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/isLastDayOfMonth/index.js




/**
 * @name isLastDayOfMonth
 * @category Month Helpers
 * @summary Is the given date the last day of a month?
 *
 * @description
 * Is the given date the last day of a month?
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the date to check
 * @returns {Boolean} the date is the last day of a month
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // Is 28 February 2014 the last day of a month?
 * var result = isLastDayOfMonth(new Date(2014, 1, 28))
 * //=> true
 */

function isLastDayOfMonth(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  return endOfDay(date).getTime() === endOfMonth(date).getTime();
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInMonths/index.js





/**
 * @name differenceInMonths
 * @category Month Helpers
 * @summary Get the number of full months between the given dates.
 *
 * @description
 * Get the number of full months between the given dates using trunc as a default rounding method.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of full months
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many full months are between 31 January 2014 and 1 September 2014?
 * const result = differenceInMonths(new Date(2014, 8, 1), new Date(2014, 0, 31))
 * //=> 7
 */

function differenceInMonths(dirtyDateLeft, dirtyDateRight) {
  requiredArgs(2, arguments);
  var dateLeft = toDate(dirtyDateLeft);
  var dateRight = toDate(dirtyDateRight);
  var sign = compareAsc(dateLeft, dateRight);
  var difference = Math.abs(differenceInCalendarMonths(dateLeft, dateRight));
  var result; // Check for the difference of less than month

  if (difference < 1) {
    result = 0;
  } else {
    if (dateLeft.getMonth() === 1 && dateLeft.getDate() > 27) {
      // This will check if the date is end of Feb and assign a higher end of month date
      // to compare it with Jan
      dateLeft.setDate(30);
    }

    dateLeft.setMonth(dateLeft.getMonth() - sign * difference); // Math.abs(diff in full months - diff in calendar months) === 1 if last calendar month is not full
    // If so, result must be decreased by 1 in absolute value

    var isLastMonthNotFull = compareAsc(dateLeft, dateRight) === -sign; // Check for cases of one full calendar month

    if (isLastDayOfMonth(toDate(dirtyDateLeft)) && difference === 1 && compareAsc(dirtyDateLeft, dateRight) === 1) {
      isLastMonthNotFull = false;
    }

    result = sign * (difference - Number(isLastMonthNotFull));
  } // Prevent negative zero


  return result === 0 ? 0 : result;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/getTimezoneOffsetInMilliseconds/index.js
/**
 * Google Chrome as of 67.0.3396.87 introduced timezones with offset that includes seconds.
 * They usually appear for dates that denote time before the timezones were introduced
 * (e.g. for 'Europe/Prague' timezone the offset is GMT+00:57:44 before 1 October 1891
 * and GMT+01:00:00 after that date)
 *
 * Date#getTimezoneOffset returns the offset in minutes and would return 57 for the example above,
 * which would lead to incorrect calculations.
 *
 * This function returns the timezone offset in milliseconds that takes seconds in account.
 */
function getTimezoneOffsetInMilliseconds(date) {
  var utcDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds()));
  utcDate.setUTCFullYear(date.getFullYear());
  return date.getTime() - utcDate.getTime();
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/startOfDay/index.js


/**
 * @name startOfDay
 * @category Day Helpers
 * @summary Return the start of a day for the given date.
 *
 * @description
 * Return the start of a day for the given date.
 * The result will be in the local timezone.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the original date
 * @returns {Date} the start of a day
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // The start of a day for 2 September 2014 11:55:00:
 * const result = startOfDay(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Sep 02 2014 00:00:00
 */

function startOfDay(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  date.setHours(0, 0, 0, 0);
  return date;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInCalendarDays/index.js



var MILLISECONDS_IN_DAY = 86400000;
/**
 * @name differenceInCalendarDays
 * @category Day Helpers
 * @summary Get the number of calendar days between the given dates.
 *
 * @description
 * Get the number of calendar days between the given dates. This means that the times are removed
 * from the dates and then the difference in days is calculated.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of calendar days
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many calendar days are between
 * // 2 July 2011 23:00:00 and 2 July 2012 00:00:00?
 * const result = differenceInCalendarDays(
 *   new Date(2012, 6, 2, 0, 0),
 *   new Date(2011, 6, 2, 23, 0)
 * )
 * //=> 366
 * // How many calendar days are between
 * // 2 July 2011 23:59:00 and 3 July 2011 00:01:00?
 * const result = differenceInCalendarDays(
 *   new Date(2011, 6, 3, 0, 1),
 *   new Date(2011, 6, 2, 23, 59)
 * )
 * //=> 1
 */

function differenceInCalendarDays(dirtyDateLeft, dirtyDateRight) {
  requiredArgs(2, arguments);
  var startOfDayLeft = startOfDay(dirtyDateLeft);
  var startOfDayRight = startOfDay(dirtyDateRight);
  var timestampLeft = startOfDayLeft.getTime() - getTimezoneOffsetInMilliseconds(startOfDayLeft);
  var timestampRight = startOfDayRight.getTime() - getTimezoneOffsetInMilliseconds(startOfDayRight); // Round the number of days to the nearest integer
  // because the number of milliseconds in a day is not constant
  // (e.g. it's different in the day of the daylight saving time clock shift)

  return Math.round((timestampLeft - timestampRight) / MILLISECONDS_IN_DAY);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInDays/index.js


 // Like `compareAsc` but uses local time not UTC, which is needed
// for accurate equality comparisons of UTC timestamps that end up
// having the same representation in local time, e.g. one hour before
// DST ends vs. the instant that DST ends.

function compareLocalAsc(dateLeft, dateRight) {
  var diff = dateLeft.getFullYear() - dateRight.getFullYear() || dateLeft.getMonth() - dateRight.getMonth() || dateLeft.getDate() - dateRight.getDate() || dateLeft.getHours() - dateRight.getHours() || dateLeft.getMinutes() - dateRight.getMinutes() || dateLeft.getSeconds() - dateRight.getSeconds() || dateLeft.getMilliseconds() - dateRight.getMilliseconds();

  if (diff < 0) {
    return -1;
  } else if (diff > 0) {
    return 1; // Return 0 if diff is 0; return NaN if diff is NaN
  } else {
    return diff;
  }
}
/**
 * @name differenceInDays
 * @category Day Helpers
 * @summary Get the number of full days between the given dates.
 *
 * @description
 * Get the number of full day periods between two dates. Fractional days are
 * truncated towards zero.
 *
 * One "full day" is the distance between a local time in one day to the same
 * local time on the next or previous day. A full day can sometimes be less than
 * or more than 24 hours if a daylight savings change happens between two dates.
 *
 * To ignore DST and only measure exact 24-hour periods, use this instead:
 * `Math.floor(differenceInHours(dateLeft, dateRight)/24)|0`.
 *
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of full days according to the local timezone
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many full days are between
 * // 2 July 2011 23:00:00 and 2 July 2012 00:00:00?
 * const result = differenceInDays(
 *   new Date(2012, 6, 2, 0, 0),
 *   new Date(2011, 6, 2, 23, 0)
 * )
 * //=> 365
 * // How many full days are between
 * // 2 July 2011 23:59:00 and 3 July 2011 00:01:00?
 * const result = differenceInDays(
 *   new Date(2011, 6, 3, 0, 1),
 *   new Date(2011, 6, 2, 23, 59)
 * )
 * //=> 0
 * // How many full days are between
 * // 1 March 2020 0:00 and 1 June 2020 0:00 ?
 * // Note: because local time is used, the
 * // result will always be 92 days, even in
 * // time zones where DST starts and the
 * // period has only 92*24-1 hours.
 * const result = differenceInDays(
 *   new Date(2020, 5, 1),
 *   new Date(2020, 2, 1)
 * )
//=> 92
 */


function differenceInDays(dirtyDateLeft, dirtyDateRight) {
  requiredArgs(2, arguments);
  var dateLeft = toDate(dirtyDateLeft);
  var dateRight = toDate(dirtyDateRight);
  var sign = compareLocalAsc(dateLeft, dateRight);
  var difference = Math.abs(differenceInCalendarDays(dateLeft, dateRight));
  dateLeft.setDate(dateLeft.getDate() - sign * difference); // Math.abs(diff in full days - diff in calendar days) === 1 if last calendar day is not full
  // If so, result must be decreased by 1 in absolute value

  var isLastDayNotFull = Number(compareLocalAsc(dateLeft, dateRight) === -sign);
  var result = sign * (difference - isLastDayNotFull); // Prevent negative zero

  return result === 0 ? 0 : result;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/roundingMethods/index.js
var roundingMap = {
  ceil: Math.ceil,
  round: Math.round,
  floor: Math.floor,
  trunc: function (value) {
    return value < 0 ? Math.ceil(value) : Math.floor(value);
  } // Math.trunc is not supported by IE

};
var defaultRoundingMethod = 'trunc';
function getRoundingMethod(method) {
  return method ? roundingMap[method] : roundingMap[defaultRoundingMethod];
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInWeeks/index.js



/**
 * @name differenceInWeeks
 * @category Week Helpers
 * @summary Get the number of full weeks between the given dates.
 *
 * @description
 * Get the number of full weeks between two dates. Fractional weeks are
 * truncated towards zero by default.
 *
 * One "full week" is the distance between a local time in one day to the same
 * local time 7 days earlier or later. A full week can sometimes be less than
 * or more than 7*24 hours if a daylight savings change happens between two dates.
 *
 * To ignore DST and only measure exact 7*24-hour periods, use this instead:
 * `Math.floor(differenceInHours(dateLeft, dateRight)/(7*24))|0`.
 *
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @param {Object} [options] - an object with options.
 * @param {String} [options.roundingMethod='trunc'] - a rounding method (`ceil`, `floor`, `round` or `trunc`)
 * @returns {Number} the number of full weeks
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many full weeks are between 5 July 2014 and 20 July 2014?
 * const result = differenceInWeeks(new Date(2014, 6, 20), new Date(2014, 6, 5))
 * //=> 2
 *
 * // How many full weeks are between
 * // 1 March 2020 0:00 and 6 June 2020 0:00 ?
 * // Note: because local time is used, the
 * // result will always be 8 weeks (54 days),
 * // even if DST starts and the period has
 * // only 54*24-1 hours.
 * const result = differenceInWeeks(
 *   new Date(2020, 5, 1),
 *   new Date(2020, 2, 6)
 * )
 * //=> 8
 */

function differenceInWeeks(dateLeft, dateRight, options) {
  requiredArgs(2, arguments);
  var diff = differenceInDays(dateLeft, dateRight) / 7;
  return getRoundingMethod(options === null || options === void 0 ? void 0 : options.roundingMethod)(diff);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/constants/index.js
/**
 * Days in 1 week.
 *
 * @name daysInWeek
 * @constant
 * @type {number}
 * @default
 */
var daysInWeek = 7;
/**
 * Maximum allowed time.
 *
 * @name maxTime
 * @constant
 * @type {number}
 * @default
 */

var maxTime = Math.pow(10, 8) * 24 * 60 * 60 * 1000;
/**
 * Milliseconds in 1 minute
 *
 * @name millisecondsInMinute
 * @constant
 * @type {number}
 * @default
 */

var millisecondsInMinute = 60000;
/**
 * Milliseconds in 1 hour
 *
 * @name millisecondsInHour
 * @constant
 * @type {number}
 * @default
 */

var millisecondsInHour = 3600000;
/**
 * Milliseconds in 1 second
 *
 * @name millisecondsInSecond
 * @constant
 * @type {number}
 * @default
 */

var millisecondsInSecond = 1000;
/**
 * Minimum allowed time.
 *
 * @name minTime
 * @constant
 * @type {number}
 * @default
 */

var minTime = -maxTime;
/**
 * Minutes in 1 hour
 *
 * @name minutesInHour
 * @constant
 * @type {number}
 * @default
 */

var minutesInHour = 60;
/**
 * Months in 1 quarter
 *
 * @name monthsInQuarter
 * @constant
 * @type {number}
 * @default
 */

var monthsInQuarter = 3;
/**
 * Months in 1 year
 *
 * @name monthsInYear
 * @constant
 * @type {number}
 * @default
 */

var monthsInYear = 12;
/**
 * Quarters in 1 year
 *
 * @name quartersInYear
 * @constant
 * @type {number}
 * @default
 */

var quartersInYear = 4;
/**
 * Seconds in 1 hour
 *
 * @name secondsInHour
 * @constant
 * @type {number}
 * @default
 */

var secondsInHour = 3600;
/**
 * Seconds in 1 minute
 *
 * @name secondsInMinute
 * @constant
 * @type {number}
 * @default
 */

var secondsInMinute = 60;
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInMilliseconds/index.js


/**
 * @name differenceInMilliseconds
 * @category Millisecond Helpers
 * @summary Get the number of milliseconds between the given dates.
 *
 * @description
 * Get the number of milliseconds between the given dates.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @returns {Number} the number of milliseconds
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many milliseconds are between
 * // 2 July 2014 12:30:20.600 and 2 July 2014 12:30:21.700?
 * const result = differenceInMilliseconds(
 *   new Date(2014, 6, 2, 12, 30, 21, 700),
 *   new Date(2014, 6, 2, 12, 30, 20, 600)
 * )
 * //=> 1100
 */

function differenceInMilliseconds(dateLeft, dateRight) {
  requiredArgs(2, arguments);
  return toDate(dateLeft).getTime() - toDate(dateRight).getTime();
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/differenceInHours/index.js




/**
 * @name differenceInHours
 * @category Hour Helpers
 * @summary Get the number of hours between the given dates.
 *
 * @description
 * Get the number of hours between the given dates.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} dateLeft - the later date
 * @param {Date|Number} dateRight - the earlier date
 * @param {Object} [options] - an object with options.
 * @param {String} [options.roundingMethod='trunc'] - a rounding method (`ceil`, `floor`, `round` or `trunc`)
 * @returns {Number} the number of hours
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many hours are between 2 July 2014 06:50:00 and 2 July 2014 19:00:00?
 * const result = differenceInHours(
 *   new Date(2014, 6, 2, 19, 0),
 *   new Date(2014, 6, 2, 6, 50)
 * )
 * //=> 12
 */

function differenceInHours(dateLeft, dateRight, options) {
  requiredArgs(2, arguments);
  var diff = differenceInMilliseconds(dateLeft, dateRight) / millisecondsInHour;
  return getRoundingMethod(options === null || options === void 0 ? void 0 : options.roundingMethod)(diff);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/toInteger/index.js
function toInteger(dirtyNumber) {
  if (dirtyNumber === null || dirtyNumber === true || dirtyNumber === false) {
    return NaN;
  }

  var number = Number(dirtyNumber);

  if (isNaN(number)) {
    return number;
  }

  return number < 0 ? Math.ceil(number) : Math.floor(number);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/addMonths/index.js



/**
 * @name addMonths
 * @category Month Helpers
 * @summary Add the specified number of months to the given date.
 *
 * @description
 * Add the specified number of months to the given date.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the date to be changed
 * @param {Number} amount - the amount of months to be added. Positive decimals will be rounded using `Math.floor`, decimals less than zero will be rounded using `Math.ceil`.
 * @returns {Date} the new date with the months added
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // Add 5 months to 1 September 2014:
 * const result = addMonths(new Date(2014, 8, 1), 5)
 * //=> Sun Feb 01 2015 00:00:00
 */

function addMonths(dirtyDate, dirtyAmount) {
  requiredArgs(2, arguments);
  var date = toDate(dirtyDate);
  var amount = toInteger(dirtyAmount);

  if (isNaN(amount)) {
    return new Date(NaN);
  }

  if (!amount) {
    // If 0 months, no-op to avoid changing times in the hour before end of DST
    return date;
  }

  var dayOfMonth = date.getDate(); // The JS Date object supports date math by accepting out-of-bounds values for
  // month, day, etc. For example, new Date(2020, 0, 0) returns 31 Dec 2019 and
  // new Date(2020, 13, 1) returns 1 Feb 2021.  This is *almost* the behavior we
  // want except that dates will wrap around the end of a month, meaning that
  // new Date(2020, 13, 31) will return 3 Mar 2021 not 28 Feb 2021 as desired. So
  // we'll default to the end of the desired month by adding 1 to the desired
  // month and using a date of 0 to back up one day to the end of the desired
  // month.

  var endOfDesiredMonth = new Date(date.getTime());
  endOfDesiredMonth.setMonth(date.getMonth() + amount + 1, 0);
  var daysInMonth = endOfDesiredMonth.getDate();

  if (dayOfMonth >= daysInMonth) {
    // If we're already at the end of the month, then this is the correct date
    // and we're done.
    return endOfDesiredMonth;
  } else {
    // Otherwise, we now know that setting the original day-of-month value won't
    // cause an overflow, so set the desired day-of-month. Note that we can't
    // just set the date of `endOfDesiredMonth` because that object may have had
    // its time changed in the unusual case where where a DST transition was on
    // the last day of the month and its local time was in the hour skipped or
    // repeated next to a DST transition.  So we use `date` instead which is
    // guaranteed to still have the original time.
    date.setFullYear(endOfDesiredMonth.getFullYear(), endOfDesiredMonth.getMonth(), dayOfMonth);
    return date;
  }
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/addYears/index.js



/**
 * @name addYears
 * @category Year Helpers
 * @summary Add the specified number of years to the given date.
 *
 * @description
 * Add the specified number of years to the given date.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the date to be changed
 * @param {Number} amount - the amount of years to be added. Positive decimals will be rounded using `Math.floor`, decimals less than zero will be rounded using `Math.ceil`.
 * @returns {Date} the new date with the years added
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // Add 5 years to 1 September 2014:
 * const result = addYears(new Date(2014, 8, 1), 5)
 * //=> Sun Sep 01 2019 00:00:00
 */

function addYears(dirtyDate, dirtyAmount) {
  requiredArgs(2, arguments);
  var amount = toInteger(dirtyAmount);
  return addMonths(dirtyDate, amount * 12);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/addDays/index.js



/**
 * @name addDays
 * @category Day Helpers
 * @summary Add the specified number of days to the given date.
 *
 * @description
 * Add the specified number of days to the given date.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the date to be changed
 * @param {Number} amount - the amount of days to be added. Positive decimals will be rounded using `Math.floor`, decimals less than zero will be rounded using `Math.ceil`.
 * @returns {Date} - the new date with the days added
 * @throws {TypeError} - 2 arguments required
 *
 * @example
 * // Add 10 days to 1 September 2014:
 * const result = addDays(new Date(2014, 8, 1), 10)
 * //=> Thu Sep 11 2014 00:00:00
 */

function addDays(dirtyDate, dirtyAmount) {
  requiredArgs(2, arguments);
  var date = toDate(dirtyDate);
  var amount = toInteger(dirtyAmount);

  if (isNaN(amount)) {
    return new Date(NaN);
  }

  if (!amount) {
    // If 0 days, no-op to avoid changing times in the hour before end of DST
    return date;
  }

  date.setDate(date.getDate() + amount);
  return date;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/addWeeks/index.js



/**
 * @name addWeeks
 * @category Week Helpers
 * @summary Add the specified number of weeks to the given date.
 *
 * @description
 * Add the specified number of week to the given date.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the date to be changed
 * @param {Number} amount - the amount of weeks to be added. Positive decimals will be rounded using `Math.floor`, decimals less than zero will be rounded using `Math.ceil`.
 * @returns {Date} the new date with the weeks added
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // Add 4 weeks to 1 September 2014:
 * const result = addWeeks(new Date(2014, 8, 1), 4)
 * //=> Mon Sep 29 2014 00:00:00
 */

function addWeeks(dirtyDate, dirtyAmount) {
  requiredArgs(2, arguments);
  var amount = toInteger(dirtyAmount);
  var days = amount * 7;
  return addDays(dirtyDate, days);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/addMilliseconds/index.js



/**
 * @name addMilliseconds
 * @category Millisecond Helpers
 * @summary Add the specified number of milliseconds to the given date.
 *
 * @description
 * Add the specified number of milliseconds to the given date.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the date to be changed
 * @param {Number} amount - the amount of milliseconds to be added. Positive decimals will be rounded using `Math.floor`, decimals less than zero will be rounded using `Math.ceil`.
 * @returns {Date} the new date with the milliseconds added
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // Add 750 milliseconds to 10 July 2014 12:45:30.000:
 * const result = addMilliseconds(new Date(2014, 6, 10, 12, 45, 30, 0), 750)
 * //=> Thu Jul 10 2014 12:45:30.750
 */

function addMilliseconds(dirtyDate, dirtyAmount) {
  requiredArgs(2, arguments);
  var timestamp = toDate(dirtyDate).getTime();
  var amount = toInteger(dirtyAmount);
  return new Date(timestamp + amount);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/addHours/index.js



var MILLISECONDS_IN_HOUR = 3600000;
/**
 * @name addHours
 * @category Hour Helpers
 * @summary Add the specified number of hours to the given date.
 *
 * @description
 * Add the specified number of hours to the given date.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the date to be changed
 * @param {Number} amount - the amount of hours to be added. Positive decimals will be rounded using `Math.floor`, decimals less than zero will be rounded using `Math.ceil`.
 * @returns {Date} the new date with the hours added
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // Add 2 hours to 10 July 2014 23:00:00:
 * const result = addHours(new Date(2014, 6, 10, 23, 0), 2)
 * //=> Fri Jul 11 2014 01:00:00
 */

function addHours(dirtyDate, dirtyAmount) {
  requiredArgs(2, arguments);
  var amount = toInteger(dirtyAmount);
  return addMilliseconds(dirtyDate, amount * MILLISECONDS_IN_HOUR);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/isDate/index.js

/**
 * @name isDate
 * @category Common Helpers
 * @summary Is the given value a date?
 *
 * @description
 * Returns true if the given value is an instance of Date. The function works for dates transferred across iframes.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {*} value - the value to check
 * @returns {boolean} true if the given value is a date
 * @throws {TypeError} 1 arguments required
 *
 * @example
 * // For a valid date:
 * const result = isDate(new Date())
 * //=> true
 *
 * @example
 * // For an invalid date:
 * const result = isDate(new Date(NaN))
 * //=> true
 *
 * @example
 * // For some value:
 * const result = isDate('2014-02-31')
 * //=> false
 *
 * @example
 * // For an object:
 * const result = isDate({})
 * //=> false
 */

function isDate(value) {
  requiredArgs(1, arguments);
  return value instanceof Date || typeof value === 'object' && Object.prototype.toString.call(value) === '[object Date]';
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/isValid/index.js



/**
 * @name isValid
 * @category Common Helpers
 * @summary Is the given date valid?
 *
 * @description
 * Returns false if argument is Invalid Date and true otherwise.
 * Argument is converted to Date using `toDate`. See [toDate]{@link https://date-fns.org/docs/toDate}
 * Invalid Date is a Date, whose time value is NaN.
 *
 * Time value of Date: http://es5.github.io/#x15.9.1.1
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * - Now `isValid` doesn't throw an exception
 *   if the first argument is not an instance of Date.
 *   Instead, argument is converted beforehand using `toDate`.
 *
 *   Examples:
 *
 *   | `isValid` argument        | Before v2.0.0 | v2.0.0 onward |
 *   |---------------------------|---------------|---------------|
 *   | `new Date()`              | `true`        | `true`        |
 *   | `new Date('2016-01-01')`  | `true`        | `true`        |
 *   | `new Date('')`            | `false`       | `false`       |
 *   | `new Date(1488370835081)` | `true`        | `true`        |
 *   | `new Date(NaN)`           | `false`       | `false`       |
 *   | `'2016-01-01'`            | `TypeError`   | `false`       |
 *   | `''`                      | `TypeError`   | `false`       |
 *   | `1488370835081`           | `TypeError`   | `true`        |
 *   | `NaN`                     | `TypeError`   | `false`       |
 *
 *   We introduce this change to make *date-fns* consistent with ECMAScript behavior
 *   that try to coerce arguments to the expected type
 *   (which is also the case with other *date-fns* functions).
 *
 * @param {*} date - the date to check
 * @returns {Boolean} the date is valid
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // For the valid date:
 * const result = isValid(new Date(2014, 1, 31))
 * //=> true
 *
 * @example
 * // For the value, convertable into a date:
 * const result = isValid(1393804800000)
 * //=> true
 *
 * @example
 * // For the invalid date:
 * const result = isValid(new Date(''))
 * //=> false
 */

function isValid(dirtyDate) {
  requiredArgs(1, arguments);

  if (!isDate(dirtyDate) && typeof dirtyDate !== 'number') {
    return false;
  }

  var date = toDate(dirtyDate);
  return !isNaN(Number(date));
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/en-US/_lib/formatDistance/index.js
var formatDistanceLocale = {
  lessThanXSeconds: {
    one: 'less than a second',
    other: 'less than {{count}} seconds'
  },
  xSeconds: {
    one: '1 second',
    other: '{{count}} seconds'
  },
  halfAMinute: 'half a minute',
  lessThanXMinutes: {
    one: 'less than a minute',
    other: 'less than {{count}} minutes'
  },
  xMinutes: {
    one: '1 minute',
    other: '{{count}} minutes'
  },
  aboutXHours: {
    one: 'about 1 hour',
    other: 'about {{count}} hours'
  },
  xHours: {
    one: '1 hour',
    other: '{{count}} hours'
  },
  xDays: {
    one: '1 day',
    other: '{{count}} days'
  },
  aboutXWeeks: {
    one: 'about 1 week',
    other: 'about {{count}} weeks'
  },
  xWeeks: {
    one: '1 week',
    other: '{{count}} weeks'
  },
  aboutXMonths: {
    one: 'about 1 month',
    other: 'about {{count}} months'
  },
  xMonths: {
    one: '1 month',
    other: '{{count}} months'
  },
  aboutXYears: {
    one: 'about 1 year',
    other: 'about {{count}} years'
  },
  xYears: {
    one: '1 year',
    other: '{{count}} years'
  },
  overXYears: {
    one: 'over 1 year',
    other: 'over {{count}} years'
  },
  almostXYears: {
    one: 'almost 1 year',
    other: 'almost {{count}} years'
  }
};

var formatDistance = function (token, count, options) {
  var result;
  var tokenValue = formatDistanceLocale[token];

  if (typeof tokenValue === 'string') {
    result = tokenValue;
  } else if (count === 1) {
    result = tokenValue.one;
  } else {
    result = tokenValue.other.replace('{{count}}', count.toString());
  }

  if (options !== null && options !== void 0 && options.addSuffix) {
    if (options.comparison && options.comparison > 0) {
      return 'in ' + result;
    } else {
      return result + ' ago';
    }
  }

  return result;
};

/* harmony default export */ var _lib_formatDistance = (formatDistance);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/_lib/buildFormatLongFn/index.js
function buildFormatLongFn(args) {
  return function () {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    // TODO: Remove String()
    var width = options.width ? String(options.width) : args.defaultWidth;
    var format = args.formats[width] || args.formats[args.defaultWidth];
    return format;
  };
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/en-US/_lib/formatLong/index.js

var dateFormats = {
  full: 'EEEE, MMMM do, y',
  long: 'MMMM do, y',
  medium: 'MMM d, y',
  short: 'MM/dd/yyyy'
};
var timeFormats = {
  full: 'h:mm:ss a zzzz',
  long: 'h:mm:ss a z',
  medium: 'h:mm:ss a',
  short: 'h:mm a'
};
var dateTimeFormats = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: '{{date}}, {{time}}',
  short: '{{date}}, {{time}}'
};
var formatLong = {
  date: buildFormatLongFn({
    formats: dateFormats,
    defaultWidth: 'full'
  }),
  time: buildFormatLongFn({
    formats: timeFormats,
    defaultWidth: 'full'
  }),
  dateTime: buildFormatLongFn({
    formats: dateTimeFormats,
    defaultWidth: 'full'
  })
};
/* harmony default export */ var _lib_formatLong = (formatLong);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/en-US/_lib/formatRelative/index.js
var formatRelativeLocale = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: 'P'
};

var formatRelative = function (token, _date, _baseDate, _options) {
  return formatRelativeLocale[token];
};

/* harmony default export */ var _lib_formatRelative = (formatRelative);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/_lib/buildLocalizeFn/index.js
function buildLocalizeFn(args) {
  return function (dirtyIndex, dirtyOptions) {
    var options = dirtyOptions || {};
    var context = options.context ? String(options.context) : 'standalone';
    var valuesArray;

    if (context === 'formatting' && args.formattingValues) {
      var defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
      var width = options.width ? String(options.width) : defaultWidth;
      valuesArray = args.formattingValues[width] || args.formattingValues[defaultWidth];
    } else {
      var _defaultWidth = args.defaultWidth;

      var _width = options.width ? String(options.width) : args.defaultWidth;

      valuesArray = args.values[_width] || args.values[_defaultWidth];
    }

    var index = args.argumentCallback ? args.argumentCallback(dirtyIndex) : dirtyIndex; // @ts-ignore: For some reason TypeScript just don't want to match it, no matter how hard we try. I challenge you to try to remove it!

    return valuesArray[index];
  };
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/en-US/_lib/localize/index.js

var eraValues = {
  narrow: ['B', 'A'],
  abbreviated: ['BC', 'AD'],
  wide: ['Before Christ', 'Anno Domini']
};
var quarterValues = {
  narrow: ['1', '2', '3', '4'],
  abbreviated: ['Q1', 'Q2', 'Q3', 'Q4'],
  wide: ['1st quarter', '2nd quarter', '3rd quarter', '4th quarter']
}; // Note: in English, the names of days of the week and months are capitalized.
// If you are making a new locale based on this one, check if the same is true for the language you're working on.
// Generally, formatted dates should look like they are in the middle of a sentence,
// e.g. in Spanish language the weekdays and months should be in the lowercase.

var monthValues = {
  narrow: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
  abbreviated: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  wide: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
var dayValues = {
  narrow: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  short: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  abbreviated: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  wide: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
};
var dayPeriodValues = {
  narrow: {
    am: 'a',
    pm: 'p',
    midnight: 'mi',
    noon: 'n',
    morning: 'morning',
    afternoon: 'afternoon',
    evening: 'evening',
    night: 'night'
  },
  abbreviated: {
    am: 'AM',
    pm: 'PM',
    midnight: 'midnight',
    noon: 'noon',
    morning: 'morning',
    afternoon: 'afternoon',
    evening: 'evening',
    night: 'night'
  },
  wide: {
    am: 'a.m.',
    pm: 'p.m.',
    midnight: 'midnight',
    noon: 'noon',
    morning: 'morning',
    afternoon: 'afternoon',
    evening: 'evening',
    night: 'night'
  }
};
var formattingDayPeriodValues = {
  narrow: {
    am: 'a',
    pm: 'p',
    midnight: 'mi',
    noon: 'n',
    morning: 'in the morning',
    afternoon: 'in the afternoon',
    evening: 'in the evening',
    night: 'at night'
  },
  abbreviated: {
    am: 'AM',
    pm: 'PM',
    midnight: 'midnight',
    noon: 'noon',
    morning: 'in the morning',
    afternoon: 'in the afternoon',
    evening: 'in the evening',
    night: 'at night'
  },
  wide: {
    am: 'a.m.',
    pm: 'p.m.',
    midnight: 'midnight',
    noon: 'noon',
    morning: 'in the morning',
    afternoon: 'in the afternoon',
    evening: 'in the evening',
    night: 'at night'
  }
};

var ordinalNumber = function (dirtyNumber, _options) {
  var number = Number(dirtyNumber); // If ordinal numbers depend on context, for example,
  // if they are different for different grammatical genders,
  // use `options.unit`.
  //
  // `unit` can be 'year', 'quarter', 'month', 'week', 'date', 'dayOfYear',
  // 'day', 'hour', 'minute', 'second'.

  var rem100 = number % 100;

  if (rem100 > 20 || rem100 < 10) {
    switch (rem100 % 10) {
      case 1:
        return number + 'st';

      case 2:
        return number + 'nd';

      case 3:
        return number + 'rd';
    }
  }

  return number + 'th';
};

var localize_localize = {
  ordinalNumber: ordinalNumber,
  era: buildLocalizeFn({
    values: eraValues,
    defaultWidth: 'wide'
  }),
  quarter: buildLocalizeFn({
    values: quarterValues,
    defaultWidth: 'wide',
    argumentCallback: function (quarter) {
      return quarter - 1;
    }
  }),
  month: buildLocalizeFn({
    values: monthValues,
    defaultWidth: 'wide'
  }),
  day: buildLocalizeFn({
    values: dayValues,
    defaultWidth: 'wide'
  }),
  dayPeriod: buildLocalizeFn({
    values: dayPeriodValues,
    defaultWidth: 'wide',
    formattingValues: formattingDayPeriodValues,
    defaultFormattingWidth: 'wide'
  })
};
/* harmony default export */ var _lib_localize = (localize_localize);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/_lib/buildMatchFn/index.js
function buildMatchFn(args) {
  return function (string) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var width = options.width;
    var matchPattern = width && args.matchPatterns[width] || args.matchPatterns[args.defaultMatchWidth];
    var matchResult = string.match(matchPattern);

    if (!matchResult) {
      return null;
    }

    var matchedString = matchResult[0];
    var parsePatterns = width && args.parsePatterns[width] || args.parsePatterns[args.defaultParseWidth];
    var key = Array.isArray(parsePatterns) ? findIndex(parsePatterns, function (pattern) {
      return pattern.test(matchedString);
    }) : findKey(parsePatterns, function (pattern) {
      return pattern.test(matchedString);
    });
    var value;
    value = args.valueCallback ? args.valueCallback(key) : key;
    value = options.valueCallback ? options.valueCallback(value) : value;
    var rest = string.slice(matchedString.length);
    return {
      value: value,
      rest: rest
    };
  };
}

function findKey(object, predicate) {
  for (var key in object) {
    if (object.hasOwnProperty(key) && predicate(object[key])) {
      return key;
    }
  }

  return undefined;
}

function findIndex(array, predicate) {
  for (var key = 0; key < array.length; key++) {
    if (predicate(array[key])) {
      return key;
    }
  }

  return undefined;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/_lib/buildMatchPatternFn/index.js
function buildMatchPatternFn(args) {
  return function (string) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var matchResult = string.match(args.matchPattern);
    if (!matchResult) return null;
    var matchedString = matchResult[0];
    var parseResult = string.match(args.parsePattern);
    if (!parseResult) return null;
    var value = args.valueCallback ? args.valueCallback(parseResult[0]) : parseResult[0];
    value = options.valueCallback ? options.valueCallback(value) : value;
    var rest = string.slice(matchedString.length);
    return {
      value: value,
      rest: rest
    };
  };
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/en-US/_lib/match/index.js


var matchOrdinalNumberPattern = /^(\d+)(th|st|nd|rd)?/i;
var parseOrdinalNumberPattern = /\d+/i;
var matchEraPatterns = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
};
var parseEraPatterns = {
  any: [/^b/i, /^(a|c)/i]
};
var matchQuarterPatterns = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
};
var parseQuarterPatterns = {
  any: [/1/i, /2/i, /3/i, /4/i]
};
var matchMonthPatterns = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
};
var parseMonthPatterns = {
  narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
  any: [/^ja/i, /^f/i, /^mar/i, /^ap/i, /^may/i, /^jun/i, /^jul/i, /^au/i, /^s/i, /^o/i, /^n/i, /^d/i]
};
var matchDayPatterns = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
};
var parseDayPatterns = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
};
var matchDayPeriodPatterns = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
};
var parseDayPeriodPatterns = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
};
var match_match = {
  ordinalNumber: buildMatchPatternFn({
    matchPattern: matchOrdinalNumberPattern,
    parsePattern: parseOrdinalNumberPattern,
    valueCallback: function (value) {
      return parseInt(value, 10);
    }
  }),
  era: buildMatchFn({
    matchPatterns: matchEraPatterns,
    defaultMatchWidth: 'wide',
    parsePatterns: parseEraPatterns,
    defaultParseWidth: 'any'
  }),
  quarter: buildMatchFn({
    matchPatterns: matchQuarterPatterns,
    defaultMatchWidth: 'wide',
    parsePatterns: parseQuarterPatterns,
    defaultParseWidth: 'any',
    valueCallback: function (index) {
      return index + 1;
    }
  }),
  month: buildMatchFn({
    matchPatterns: matchMonthPatterns,
    defaultMatchWidth: 'wide',
    parsePatterns: parseMonthPatterns,
    defaultParseWidth: 'any'
  }),
  day: buildMatchFn({
    matchPatterns: matchDayPatterns,
    defaultMatchWidth: 'wide',
    parsePatterns: parseDayPatterns,
    defaultParseWidth: 'any'
  }),
  dayPeriod: buildMatchFn({
    matchPatterns: matchDayPeriodPatterns,
    defaultMatchWidth: 'any',
    parsePatterns: parseDayPeriodPatterns,
    defaultParseWidth: 'any'
  })
};
/* harmony default export */ var _lib_match = (match_match);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/en-US/index.js






/**
 * @type {Locale}
 * @category Locales
 * @summary English locale (United States).
 * @language English
 * @iso-639-2 eng
 * @author Sasha Koss [@kossnocorp]{@link https://github.com/kossnocorp}
 * @author Lesha Koss [@leshakoss]{@link https://github.com/leshakoss}
 */
var en_US_locale = {
  code: 'en-US',
  formatDistance: _lib_formatDistance,
  formatLong: _lib_formatLong,
  formatRelative: _lib_formatRelative,
  localize: _lib_localize,
  match: _lib_match,
  options: {
    weekStartsOn: 0
    /* Sunday */
    ,
    firstWeekContainsDate: 1
  }
};
/* harmony default export */ var en_US = (en_US_locale);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/subMilliseconds/index.js



/**
 * @name subMilliseconds
 * @category Millisecond Helpers
 * @summary Subtract the specified number of milliseconds from the given date.
 *
 * @description
 * Subtract the specified number of milliseconds from the given date.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|Number} date - the date to be changed
 * @param {Number} amount - the amount of milliseconds to be subtracted. Positive decimals will be rounded using `Math.floor`, decimals less than zero will be rounded using `Math.ceil`.
 * @returns {Date} the new date with the milliseconds subtracted
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // Subtract 750 milliseconds from 10 July 2014 12:45:30.000:
 * const result = subMilliseconds(new Date(2014, 6, 10, 12, 45, 30, 0), 750)
 * //=> Thu Jul 10 2014 12:45:29.250
 */

function subMilliseconds(dirtyDate, dirtyAmount) {
  requiredArgs(2, arguments);
  var amount = toInteger(dirtyAmount);
  return addMilliseconds(dirtyDate, -amount);
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/getUTCDayOfYear/index.js


var getUTCDayOfYear_MILLISECONDS_IN_DAY = 86400000; // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function getUTCDayOfYear(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  var timestamp = date.getTime();
  date.setUTCMonth(0, 1);
  date.setUTCHours(0, 0, 0, 0);
  var startOfYearTimestamp = date.getTime();
  var difference = timestamp - startOfYearTimestamp;
  return Math.floor(difference / getUTCDayOfYear_MILLISECONDS_IN_DAY) + 1;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/startOfUTCISOWeek/index.js

 // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function startOfUTCISOWeek(dirtyDate) {
  requiredArgs(1, arguments);
  var weekStartsOn = 1;
  var date = toDate(dirtyDate);
  var day = date.getUTCDay();
  var diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
  date.setUTCDate(date.getUTCDate() - diff);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/getUTCISOWeekYear/index.js


 // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function getUTCISOWeekYear(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  var year = date.getUTCFullYear();
  var fourthOfJanuaryOfNextYear = new Date(0);
  fourthOfJanuaryOfNextYear.setUTCFullYear(year + 1, 0, 4);
  fourthOfJanuaryOfNextYear.setUTCHours(0, 0, 0, 0);
  var startOfNextYear = startOfUTCISOWeek(fourthOfJanuaryOfNextYear);
  var fourthOfJanuaryOfThisYear = new Date(0);
  fourthOfJanuaryOfThisYear.setUTCFullYear(year, 0, 4);
  fourthOfJanuaryOfThisYear.setUTCHours(0, 0, 0, 0);
  var startOfThisYear = startOfUTCISOWeek(fourthOfJanuaryOfThisYear);

  if (date.getTime() >= startOfNextYear.getTime()) {
    return year + 1;
  } else if (date.getTime() >= startOfThisYear.getTime()) {
    return year;
  } else {
    return year - 1;
  }
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/startOfUTCISOWeekYear/index.js


 // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function startOfUTCISOWeekYear(dirtyDate) {
  requiredArgs(1, arguments);
  var year = getUTCISOWeekYear(dirtyDate);
  var fourthOfJanuary = new Date(0);
  fourthOfJanuary.setUTCFullYear(year, 0, 4);
  fourthOfJanuary.setUTCHours(0, 0, 0, 0);
  var date = startOfUTCISOWeek(fourthOfJanuary);
  return date;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/getUTCISOWeek/index.js




var MILLISECONDS_IN_WEEK = 604800000; // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function getUTCISOWeek(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  var diff = startOfUTCISOWeek(date).getTime() - startOfUTCISOWeekYear(date).getTime(); // Round the number of days to the nearest integer
  // because the number of milliseconds in a week is not constant
  // (e.g. it's different in the week of the daylight saving time clock shift)

  return Math.round(diff / MILLISECONDS_IN_WEEK) + 1;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/startOfUTCWeek/index.js


 // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function startOfUTCWeek(dirtyDate, dirtyOptions) {
  requiredArgs(1, arguments);
  var options = dirtyOptions || {};
  var locale = options.locale;
  var localeWeekStartsOn = locale && locale.options && locale.options.weekStartsOn;
  var defaultWeekStartsOn = localeWeekStartsOn == null ? 0 : toInteger(localeWeekStartsOn);
  var weekStartsOn = options.weekStartsOn == null ? defaultWeekStartsOn : toInteger(options.weekStartsOn); // Test if weekStartsOn is between 0 and 6 _and_ is not NaN

  if (!(weekStartsOn >= 0 && weekStartsOn <= 6)) {
    throw new RangeError('weekStartsOn must be between 0 and 6 inclusively');
  }

  var date = toDate(dirtyDate);
  var day = date.getUTCDay();
  var diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
  date.setUTCDate(date.getUTCDate() - diff);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/getUTCWeekYear/index.js



 // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function getUTCWeekYear(dirtyDate, dirtyOptions) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  var year = date.getUTCFullYear();
  var options = dirtyOptions || {};
  var locale = options.locale;
  var localeFirstWeekContainsDate = locale && locale.options && locale.options.firstWeekContainsDate;
  var defaultFirstWeekContainsDate = localeFirstWeekContainsDate == null ? 1 : toInteger(localeFirstWeekContainsDate);
  var firstWeekContainsDate = options.firstWeekContainsDate == null ? defaultFirstWeekContainsDate : toInteger(options.firstWeekContainsDate); // Test if weekStartsOn is between 1 and 7 _and_ is not NaN

  if (!(firstWeekContainsDate >= 1 && firstWeekContainsDate <= 7)) {
    throw new RangeError('firstWeekContainsDate must be between 1 and 7 inclusively');
  }

  var firstWeekOfNextYear = new Date(0);
  firstWeekOfNextYear.setUTCFullYear(year + 1, 0, firstWeekContainsDate);
  firstWeekOfNextYear.setUTCHours(0, 0, 0, 0);
  var startOfNextYear = startOfUTCWeek(firstWeekOfNextYear, dirtyOptions);
  var firstWeekOfThisYear = new Date(0);
  firstWeekOfThisYear.setUTCFullYear(year, 0, firstWeekContainsDate);
  firstWeekOfThisYear.setUTCHours(0, 0, 0, 0);
  var startOfThisYear = startOfUTCWeek(firstWeekOfThisYear, dirtyOptions);

  if (date.getTime() >= startOfNextYear.getTime()) {
    return year + 1;
  } else if (date.getTime() >= startOfThisYear.getTime()) {
    return year;
  } else {
    return year - 1;
  }
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/startOfUTCWeekYear/index.js



 // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function startOfUTCWeekYear(dirtyDate, dirtyOptions) {
  requiredArgs(1, arguments);
  var options = dirtyOptions || {};
  var locale = options.locale;
  var localeFirstWeekContainsDate = locale && locale.options && locale.options.firstWeekContainsDate;
  var defaultFirstWeekContainsDate = localeFirstWeekContainsDate == null ? 1 : toInteger(localeFirstWeekContainsDate);
  var firstWeekContainsDate = options.firstWeekContainsDate == null ? defaultFirstWeekContainsDate : toInteger(options.firstWeekContainsDate);
  var year = getUTCWeekYear(dirtyDate, dirtyOptions);
  var firstWeek = new Date(0);
  firstWeek.setUTCFullYear(year, 0, firstWeekContainsDate);
  firstWeek.setUTCHours(0, 0, 0, 0);
  var date = startOfUTCWeek(firstWeek, dirtyOptions);
  return date;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/getUTCWeek/index.js




var getUTCWeek_MILLISECONDS_IN_WEEK = 604800000; // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function getUTCWeek(dirtyDate, options) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  var diff = startOfUTCWeek(date, options).getTime() - startOfUTCWeekYear(date, options).getTime(); // Round the number of days to the nearest integer
  // because the number of milliseconds in a week is not constant
  // (e.g. it's different in the week of the daylight saving time clock shift)

  return Math.round(diff / getUTCWeek_MILLISECONDS_IN_WEEK) + 1;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/addLeadingZeros/index.js
function addLeadingZeros(number, targetLength) {
  var sign = number < 0 ? '-' : '';
  var output = Math.abs(number).toString();

  while (output.length < targetLength) {
    output = '0' + output;
  }

  return sign + output;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/format/lightFormatters/index.js

/*
 * |     | Unit                           |     | Unit                           |
 * |-----|--------------------------------|-----|--------------------------------|
 * |  a  | AM, PM                         |  A* |                                |
 * |  d  | Day of month                   |  D  |                                |
 * |  h  | Hour [1-12]                    |  H  | Hour [0-23]                    |
 * |  m  | Minute                         |  M  | Month                          |
 * |  s  | Second                         |  S  | Fraction of second             |
 * |  y  | Year (abs)                     |  Y  |                                |
 *
 * Letters marked by * are not implemented but reserved by Unicode standard.
 */

var formatters = {
  // Year
  y: function (date, token) {
    // From http://www.unicode.org/reports/tr35/tr35-31/tr35-dates.html#Date_Format_tokens
    // | Year     |     y | yy |   yyy |  yyyy | yyyyy |
    // |----------|-------|----|-------|-------|-------|
    // | AD 1     |     1 | 01 |   001 |  0001 | 00001 |
    // | AD 12    |    12 | 12 |   012 |  0012 | 00012 |
    // | AD 123   |   123 | 23 |   123 |  0123 | 00123 |
    // | AD 1234  |  1234 | 34 |  1234 |  1234 | 01234 |
    // | AD 12345 | 12345 | 45 | 12345 | 12345 | 12345 |
    var signedYear = date.getUTCFullYear(); // Returns 1 for 1 BC (which is year 0 in JavaScript)

    var year = signedYear > 0 ? signedYear : 1 - signedYear;
    return addLeadingZeros(token === 'yy' ? year % 100 : year, token.length);
  },
  // Month
  M: function (date, token) {
    var month = date.getUTCMonth();
    return token === 'M' ? String(month + 1) : addLeadingZeros(month + 1, 2);
  },
  // Day of the month
  d: function (date, token) {
    return addLeadingZeros(date.getUTCDate(), token.length);
  },
  // AM or PM
  a: function (date, token) {
    var dayPeriodEnumValue = date.getUTCHours() / 12 >= 1 ? 'pm' : 'am';

    switch (token) {
      case 'a':
      case 'aa':
        return dayPeriodEnumValue.toUpperCase();

      case 'aaa':
        return dayPeriodEnumValue;

      case 'aaaaa':
        return dayPeriodEnumValue[0];

      case 'aaaa':
      default:
        return dayPeriodEnumValue === 'am' ? 'a.m.' : 'p.m.';
    }
  },
  // Hour [1-12]
  h: function (date, token) {
    return addLeadingZeros(date.getUTCHours() % 12 || 12, token.length);
  },
  // Hour [0-23]
  H: function (date, token) {
    return addLeadingZeros(date.getUTCHours(), token.length);
  },
  // Minute
  m: function (date, token) {
    return addLeadingZeros(date.getUTCMinutes(), token.length);
  },
  // Second
  s: function (date, token) {
    return addLeadingZeros(date.getUTCSeconds(), token.length);
  },
  // Fraction of second
  S: function (date, token) {
    var numberOfDigits = token.length;
    var milliseconds = date.getUTCMilliseconds();
    var fractionalSeconds = Math.floor(milliseconds * Math.pow(10, numberOfDigits - 3));
    return addLeadingZeros(fractionalSeconds, token.length);
  }
};
/* harmony default export */ var lightFormatters = (formatters);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/format/formatters/index.js







var dayPeriodEnum = {
  am: 'am',
  pm: 'pm',
  midnight: 'midnight',
  noon: 'noon',
  morning: 'morning',
  afternoon: 'afternoon',
  evening: 'evening',
  night: 'night'
};
/*
 * |     | Unit                           |     | Unit                           |
 * |-----|--------------------------------|-----|--------------------------------|
 * |  a  | AM, PM                         |  A* | Milliseconds in day            |
 * |  b  | AM, PM, noon, midnight         |  B  | Flexible day period            |
 * |  c  | Stand-alone local day of week  |  C* | Localized hour w/ day period   |
 * |  d  | Day of month                   |  D  | Day of year                    |
 * |  e  | Local day of week              |  E  | Day of week                    |
 * |  f  |                                |  F* | Day of week in month           |
 * |  g* | Modified Julian day            |  G  | Era                            |
 * |  h  | Hour [1-12]                    |  H  | Hour [0-23]                    |
 * |  i! | ISO day of week                |  I! | ISO week of year               |
 * |  j* | Localized hour w/ day period   |  J* | Localized hour w/o day period  |
 * |  k  | Hour [1-24]                    |  K  | Hour [0-11]                    |
 * |  l* | (deprecated)                   |  L  | Stand-alone month              |
 * |  m  | Minute                         |  M  | Month                          |
 * |  n  |                                |  N  |                                |
 * |  o! | Ordinal number modifier        |  O  | Timezone (GMT)                 |
 * |  p! | Long localized time            |  P! | Long localized date            |
 * |  q  | Stand-alone quarter            |  Q  | Quarter                        |
 * |  r* | Related Gregorian year         |  R! | ISO week-numbering year        |
 * |  s  | Second                         |  S  | Fraction of second             |
 * |  t! | Seconds timestamp              |  T! | Milliseconds timestamp         |
 * |  u  | Extended year                  |  U* | Cyclic year                    |
 * |  v* | Timezone (generic non-locat.)  |  V* | Timezone (location)            |
 * |  w  | Local week of year             |  W* | Week of month                  |
 * |  x  | Timezone (ISO-8601 w/o Z)      |  X  | Timezone (ISO-8601)            |
 * |  y  | Year (abs)                     |  Y  | Local week-numbering year      |
 * |  z  | Timezone (specific non-locat.) |  Z* | Timezone (aliases)             |
 *
 * Letters marked by * are not implemented but reserved by Unicode standard.
 *
 * Letters marked by ! are non-standard, but implemented by date-fns:
 * - `o` modifies the previous token to turn it into an ordinal (see `format` docs)
 * - `i` is ISO day of week. For `i` and `ii` is returns numeric ISO week days,
 *   i.e. 7 for Sunday, 1 for Monday, etc.
 * - `I` is ISO week of year, as opposed to `w` which is local week of year.
 * - `R` is ISO week-numbering year, as opposed to `Y` which is local week-numbering year.
 *   `R` is supposed to be used in conjunction with `I` and `i`
 *   for universal ISO week-numbering date, whereas
 *   `Y` is supposed to be used in conjunction with `w` and `e`
 *   for week-numbering date specific to the locale.
 * - `P` is long localized date format
 * - `p` is long localized time format
 */

var formatters_formatters = {
  // Era
  G: function (date, token, localize) {
    var era = date.getUTCFullYear() > 0 ? 1 : 0;

    switch (token) {
      // AD, BC
      case 'G':
      case 'GG':
      case 'GGG':
        return localize.era(era, {
          width: 'abbreviated'
        });
      // A, B

      case 'GGGGG':
        return localize.era(era, {
          width: 'narrow'
        });
      // Anno Domini, Before Christ

      case 'GGGG':
      default:
        return localize.era(era, {
          width: 'wide'
        });
    }
  },
  // Year
  y: function (date, token, localize) {
    // Ordinal number
    if (token === 'yo') {
      var signedYear = date.getUTCFullYear(); // Returns 1 for 1 BC (which is year 0 in JavaScript)

      var year = signedYear > 0 ? signedYear : 1 - signedYear;
      return localize.ordinalNumber(year, {
        unit: 'year'
      });
    }

    return lightFormatters.y(date, token);
  },
  // Local week-numbering year
  Y: function (date, token, localize, options) {
    var signedWeekYear = getUTCWeekYear(date, options); // Returns 1 for 1 BC (which is year 0 in JavaScript)

    var weekYear = signedWeekYear > 0 ? signedWeekYear : 1 - signedWeekYear; // Two digit year

    if (token === 'YY') {
      var twoDigitYear = weekYear % 100;
      return addLeadingZeros(twoDigitYear, 2);
    } // Ordinal number


    if (token === 'Yo') {
      return localize.ordinalNumber(weekYear, {
        unit: 'year'
      });
    } // Padding


    return addLeadingZeros(weekYear, token.length);
  },
  // ISO week-numbering year
  R: function (date, token) {
    var isoWeekYear = getUTCISOWeekYear(date); // Padding

    return addLeadingZeros(isoWeekYear, token.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function (date, token) {
    var year = date.getUTCFullYear();
    return addLeadingZeros(year, token.length);
  },
  // Quarter
  Q: function (date, token, localize) {
    var quarter = Math.ceil((date.getUTCMonth() + 1) / 3);

    switch (token) {
      // 1, 2, 3, 4
      case 'Q':
        return String(quarter);
      // 01, 02, 03, 04

      case 'QQ':
        return addLeadingZeros(quarter, 2);
      // 1st, 2nd, 3rd, 4th

      case 'Qo':
        return localize.ordinalNumber(quarter, {
          unit: 'quarter'
        });
      // Q1, Q2, Q3, Q4

      case 'QQQ':
        return localize.quarter(quarter, {
          width: 'abbreviated',
          context: 'formatting'
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)

      case 'QQQQQ':
        return localize.quarter(quarter, {
          width: 'narrow',
          context: 'formatting'
        });
      // 1st quarter, 2nd quarter, ...

      case 'QQQQ':
      default:
        return localize.quarter(quarter, {
          width: 'wide',
          context: 'formatting'
        });
    }
  },
  // Stand-alone quarter
  q: function (date, token, localize) {
    var quarter = Math.ceil((date.getUTCMonth() + 1) / 3);

    switch (token) {
      // 1, 2, 3, 4
      case 'q':
        return String(quarter);
      // 01, 02, 03, 04

      case 'qq':
        return addLeadingZeros(quarter, 2);
      // 1st, 2nd, 3rd, 4th

      case 'qo':
        return localize.ordinalNumber(quarter, {
          unit: 'quarter'
        });
      // Q1, Q2, Q3, Q4

      case 'qqq':
        return localize.quarter(quarter, {
          width: 'abbreviated',
          context: 'standalone'
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)

      case 'qqqqq':
        return localize.quarter(quarter, {
          width: 'narrow',
          context: 'standalone'
        });
      // 1st quarter, 2nd quarter, ...

      case 'qqqq':
      default:
        return localize.quarter(quarter, {
          width: 'wide',
          context: 'standalone'
        });
    }
  },
  // Month
  M: function (date, token, localize) {
    var month = date.getUTCMonth();

    switch (token) {
      case 'M':
      case 'MM':
        return lightFormatters.M(date, token);
      // 1st, 2nd, ..., 12th

      case 'Mo':
        return localize.ordinalNumber(month + 1, {
          unit: 'month'
        });
      // Jan, Feb, ..., Dec

      case 'MMM':
        return localize.month(month, {
          width: 'abbreviated',
          context: 'formatting'
        });
      // J, F, ..., D

      case 'MMMMM':
        return localize.month(month, {
          width: 'narrow',
          context: 'formatting'
        });
      // January, February, ..., December

      case 'MMMM':
      default:
        return localize.month(month, {
          width: 'wide',
          context: 'formatting'
        });
    }
  },
  // Stand-alone month
  L: function (date, token, localize) {
    var month = date.getUTCMonth();

    switch (token) {
      // 1, 2, ..., 12
      case 'L':
        return String(month + 1);
      // 01, 02, ..., 12

      case 'LL':
        return addLeadingZeros(month + 1, 2);
      // 1st, 2nd, ..., 12th

      case 'Lo':
        return localize.ordinalNumber(month + 1, {
          unit: 'month'
        });
      // Jan, Feb, ..., Dec

      case 'LLL':
        return localize.month(month, {
          width: 'abbreviated',
          context: 'standalone'
        });
      // J, F, ..., D

      case 'LLLLL':
        return localize.month(month, {
          width: 'narrow',
          context: 'standalone'
        });
      // January, February, ..., December

      case 'LLLL':
      default:
        return localize.month(month, {
          width: 'wide',
          context: 'standalone'
        });
    }
  },
  // Local week of year
  w: function (date, token, localize, options) {
    var week = getUTCWeek(date, options);

    if (token === 'wo') {
      return localize.ordinalNumber(week, {
        unit: 'week'
      });
    }

    return addLeadingZeros(week, token.length);
  },
  // ISO week of year
  I: function (date, token, localize) {
    var isoWeek = getUTCISOWeek(date);

    if (token === 'Io') {
      return localize.ordinalNumber(isoWeek, {
        unit: 'week'
      });
    }

    return addLeadingZeros(isoWeek, token.length);
  },
  // Day of the month
  d: function (date, token, localize) {
    if (token === 'do') {
      return localize.ordinalNumber(date.getUTCDate(), {
        unit: 'date'
      });
    }

    return lightFormatters.d(date, token);
  },
  // Day of year
  D: function (date, token, localize) {
    var dayOfYear = getUTCDayOfYear(date);

    if (token === 'Do') {
      return localize.ordinalNumber(dayOfYear, {
        unit: 'dayOfYear'
      });
    }

    return addLeadingZeros(dayOfYear, token.length);
  },
  // Day of week
  E: function (date, token, localize) {
    var dayOfWeek = date.getUTCDay();

    switch (token) {
      // Tue
      case 'E':
      case 'EE':
      case 'EEE':
        return localize.day(dayOfWeek, {
          width: 'abbreviated',
          context: 'formatting'
        });
      // T

      case 'EEEEE':
        return localize.day(dayOfWeek, {
          width: 'narrow',
          context: 'formatting'
        });
      // Tu

      case 'EEEEEE':
        return localize.day(dayOfWeek, {
          width: 'short',
          context: 'formatting'
        });
      // Tuesday

      case 'EEEE':
      default:
        return localize.day(dayOfWeek, {
          width: 'wide',
          context: 'formatting'
        });
    }
  },
  // Local day of week
  e: function (date, token, localize, options) {
    var dayOfWeek = date.getUTCDay();
    var localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;

    switch (token) {
      // Numerical value (Nth day of week with current locale or weekStartsOn)
      case 'e':
        return String(localDayOfWeek);
      // Padded numerical value

      case 'ee':
        return addLeadingZeros(localDayOfWeek, 2);
      // 1st, 2nd, ..., 7th

      case 'eo':
        return localize.ordinalNumber(localDayOfWeek, {
          unit: 'day'
        });

      case 'eee':
        return localize.day(dayOfWeek, {
          width: 'abbreviated',
          context: 'formatting'
        });
      // T

      case 'eeeee':
        return localize.day(dayOfWeek, {
          width: 'narrow',
          context: 'formatting'
        });
      // Tu

      case 'eeeeee':
        return localize.day(dayOfWeek, {
          width: 'short',
          context: 'formatting'
        });
      // Tuesday

      case 'eeee':
      default:
        return localize.day(dayOfWeek, {
          width: 'wide',
          context: 'formatting'
        });
    }
  },
  // Stand-alone local day of week
  c: function (date, token, localize, options) {
    var dayOfWeek = date.getUTCDay();
    var localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;

    switch (token) {
      // Numerical value (same as in `e`)
      case 'c':
        return String(localDayOfWeek);
      // Padded numerical value

      case 'cc':
        return addLeadingZeros(localDayOfWeek, token.length);
      // 1st, 2nd, ..., 7th

      case 'co':
        return localize.ordinalNumber(localDayOfWeek, {
          unit: 'day'
        });

      case 'ccc':
        return localize.day(dayOfWeek, {
          width: 'abbreviated',
          context: 'standalone'
        });
      // T

      case 'ccccc':
        return localize.day(dayOfWeek, {
          width: 'narrow',
          context: 'standalone'
        });
      // Tu

      case 'cccccc':
        return localize.day(dayOfWeek, {
          width: 'short',
          context: 'standalone'
        });
      // Tuesday

      case 'cccc':
      default:
        return localize.day(dayOfWeek, {
          width: 'wide',
          context: 'standalone'
        });
    }
  },
  // ISO day of week
  i: function (date, token, localize) {
    var dayOfWeek = date.getUTCDay();
    var isoDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;

    switch (token) {
      // 2
      case 'i':
        return String(isoDayOfWeek);
      // 02

      case 'ii':
        return addLeadingZeros(isoDayOfWeek, token.length);
      // 2nd

      case 'io':
        return localize.ordinalNumber(isoDayOfWeek, {
          unit: 'day'
        });
      // Tue

      case 'iii':
        return localize.day(dayOfWeek, {
          width: 'abbreviated',
          context: 'formatting'
        });
      // T

      case 'iiiii':
        return localize.day(dayOfWeek, {
          width: 'narrow',
          context: 'formatting'
        });
      // Tu

      case 'iiiiii':
        return localize.day(dayOfWeek, {
          width: 'short',
          context: 'formatting'
        });
      // Tuesday

      case 'iiii':
      default:
        return localize.day(dayOfWeek, {
          width: 'wide',
          context: 'formatting'
        });
    }
  },
  // AM or PM
  a: function (date, token, localize) {
    var hours = date.getUTCHours();
    var dayPeriodEnumValue = hours / 12 >= 1 ? 'pm' : 'am';

    switch (token) {
      case 'a':
      case 'aa':
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'abbreviated',
          context: 'formatting'
        });

      case 'aaa':
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'abbreviated',
          context: 'formatting'
        }).toLowerCase();

      case 'aaaaa':
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'narrow',
          context: 'formatting'
        });

      case 'aaaa':
      default:
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'wide',
          context: 'formatting'
        });
    }
  },
  // AM, PM, midnight, noon
  b: function (date, token, localize) {
    var hours = date.getUTCHours();
    var dayPeriodEnumValue;

    if (hours === 12) {
      dayPeriodEnumValue = dayPeriodEnum.noon;
    } else if (hours === 0) {
      dayPeriodEnumValue = dayPeriodEnum.midnight;
    } else {
      dayPeriodEnumValue = hours / 12 >= 1 ? 'pm' : 'am';
    }

    switch (token) {
      case 'b':
      case 'bb':
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'abbreviated',
          context: 'formatting'
        });

      case 'bbb':
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'abbreviated',
          context: 'formatting'
        }).toLowerCase();

      case 'bbbbb':
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'narrow',
          context: 'formatting'
        });

      case 'bbbb':
      default:
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'wide',
          context: 'formatting'
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function (date, token, localize) {
    var hours = date.getUTCHours();
    var dayPeriodEnumValue;

    if (hours >= 17) {
      dayPeriodEnumValue = dayPeriodEnum.evening;
    } else if (hours >= 12) {
      dayPeriodEnumValue = dayPeriodEnum.afternoon;
    } else if (hours >= 4) {
      dayPeriodEnumValue = dayPeriodEnum.morning;
    } else {
      dayPeriodEnumValue = dayPeriodEnum.night;
    }

    switch (token) {
      case 'B':
      case 'BB':
      case 'BBB':
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'abbreviated',
          context: 'formatting'
        });

      case 'BBBBB':
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'narrow',
          context: 'formatting'
        });

      case 'BBBB':
      default:
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: 'wide',
          context: 'formatting'
        });
    }
  },
  // Hour [1-12]
  h: function (date, token, localize) {
    if (token === 'ho') {
      var hours = date.getUTCHours() % 12;
      if (hours === 0) hours = 12;
      return localize.ordinalNumber(hours, {
        unit: 'hour'
      });
    }

    return lightFormatters.h(date, token);
  },
  // Hour [0-23]
  H: function (date, token, localize) {
    if (token === 'Ho') {
      return localize.ordinalNumber(date.getUTCHours(), {
        unit: 'hour'
      });
    }

    return lightFormatters.H(date, token);
  },
  // Hour [0-11]
  K: function (date, token, localize) {
    var hours = date.getUTCHours() % 12;

    if (token === 'Ko') {
      return localize.ordinalNumber(hours, {
        unit: 'hour'
      });
    }

    return addLeadingZeros(hours, token.length);
  },
  // Hour [1-24]
  k: function (date, token, localize) {
    var hours = date.getUTCHours();
    if (hours === 0) hours = 24;

    if (token === 'ko') {
      return localize.ordinalNumber(hours, {
        unit: 'hour'
      });
    }

    return addLeadingZeros(hours, token.length);
  },
  // Minute
  m: function (date, token, localize) {
    if (token === 'mo') {
      return localize.ordinalNumber(date.getUTCMinutes(), {
        unit: 'minute'
      });
    }

    return lightFormatters.m(date, token);
  },
  // Second
  s: function (date, token, localize) {
    if (token === 'so') {
      return localize.ordinalNumber(date.getUTCSeconds(), {
        unit: 'second'
      });
    }

    return lightFormatters.s(date, token);
  },
  // Fraction of second
  S: function (date, token) {
    return lightFormatters.S(date, token);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function (date, token, _localize, options) {
    var originalDate = options._originalDate || date;
    var timezoneOffset = originalDate.getTimezoneOffset();

    if (timezoneOffset === 0) {
      return 'Z';
    }

    switch (token) {
      // Hours and optional minutes
      case 'X':
        return formatTimezoneWithOptionalMinutes(timezoneOffset);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XX`

      case 'XXXX':
      case 'XX':
        // Hours and minutes without `:` delimiter
        return formatTimezone(timezoneOffset);
      // Hours, minutes and optional seconds with `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XXX`

      case 'XXXXX':
      case 'XXX': // Hours and minutes with `:` delimiter

      default:
        return formatTimezone(timezoneOffset, ':');
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function (date, token, _localize, options) {
    var originalDate = options._originalDate || date;
    var timezoneOffset = originalDate.getTimezoneOffset();

    switch (token) {
      // Hours and optional minutes
      case 'x':
        return formatTimezoneWithOptionalMinutes(timezoneOffset);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xx`

      case 'xxxx':
      case 'xx':
        // Hours and minutes without `:` delimiter
        return formatTimezone(timezoneOffset);
      // Hours, minutes and optional seconds with `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xxx`

      case 'xxxxx':
      case 'xxx': // Hours and minutes with `:` delimiter

      default:
        return formatTimezone(timezoneOffset, ':');
    }
  },
  // Timezone (GMT)
  O: function (date, token, _localize, options) {
    var originalDate = options._originalDate || date;
    var timezoneOffset = originalDate.getTimezoneOffset();

    switch (token) {
      // Short
      case 'O':
      case 'OO':
      case 'OOO':
        return 'GMT' + formatTimezoneShort(timezoneOffset, ':');
      // Long

      case 'OOOO':
      default:
        return 'GMT' + formatTimezone(timezoneOffset, ':');
    }
  },
  // Timezone (specific non-location)
  z: function (date, token, _localize, options) {
    var originalDate = options._originalDate || date;
    var timezoneOffset = originalDate.getTimezoneOffset();

    switch (token) {
      // Short
      case 'z':
      case 'zz':
      case 'zzz':
        return 'GMT' + formatTimezoneShort(timezoneOffset, ':');
      // Long

      case 'zzzz':
      default:
        return 'GMT' + formatTimezone(timezoneOffset, ':');
    }
  },
  // Seconds timestamp
  t: function (date, token, _localize, options) {
    var originalDate = options._originalDate || date;
    var timestamp = Math.floor(originalDate.getTime() / 1000);
    return addLeadingZeros(timestamp, token.length);
  },
  // Milliseconds timestamp
  T: function (date, token, _localize, options) {
    var originalDate = options._originalDate || date;
    var timestamp = originalDate.getTime();
    return addLeadingZeros(timestamp, token.length);
  }
};

function formatTimezoneShort(offset, dirtyDelimiter) {
  var sign = offset > 0 ? '-' : '+';
  var absOffset = Math.abs(offset);
  var hours = Math.floor(absOffset / 60);
  var minutes = absOffset % 60;

  if (minutes === 0) {
    return sign + String(hours);
  }

  var delimiter = dirtyDelimiter || '';
  return sign + String(hours) + delimiter + addLeadingZeros(minutes, 2);
}

function formatTimezoneWithOptionalMinutes(offset, dirtyDelimiter) {
  if (offset % 60 === 0) {
    var sign = offset > 0 ? '-' : '+';
    return sign + addLeadingZeros(Math.abs(offset) / 60, 2);
  }

  return formatTimezone(offset, dirtyDelimiter);
}

function formatTimezone(offset, dirtyDelimiter) {
  var delimiter = dirtyDelimiter || '';
  var sign = offset > 0 ? '-' : '+';
  var absOffset = Math.abs(offset);
  var hours = addLeadingZeros(Math.floor(absOffset / 60), 2);
  var minutes = addLeadingZeros(absOffset % 60, 2);
  return sign + hours + delimiter + minutes;
}

/* harmony default export */ var format_formatters = (formatters_formatters);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/format/longFormatters/index.js
function dateLongFormatter(pattern, formatLong) {
  switch (pattern) {
    case 'P':
      return formatLong.date({
        width: 'short'
      });

    case 'PP':
      return formatLong.date({
        width: 'medium'
      });

    case 'PPP':
      return formatLong.date({
        width: 'long'
      });

    case 'PPPP':
    default:
      return formatLong.date({
        width: 'full'
      });
  }
}

function timeLongFormatter(pattern, formatLong) {
  switch (pattern) {
    case 'p':
      return formatLong.time({
        width: 'short'
      });

    case 'pp':
      return formatLong.time({
        width: 'medium'
      });

    case 'ppp':
      return formatLong.time({
        width: 'long'
      });

    case 'pppp':
    default:
      return formatLong.time({
        width: 'full'
      });
  }
}

function dateTimeLongFormatter(pattern, formatLong) {
  var matchResult = pattern.match(/(P+)(p+)?/) || [];
  var datePattern = matchResult[1];
  var timePattern = matchResult[2];

  if (!timePattern) {
    return dateLongFormatter(pattern, formatLong);
  }

  var dateTimeFormat;

  switch (datePattern) {
    case 'P':
      dateTimeFormat = formatLong.dateTime({
        width: 'short'
      });
      break;

    case 'PP':
      dateTimeFormat = formatLong.dateTime({
        width: 'medium'
      });
      break;

    case 'PPP':
      dateTimeFormat = formatLong.dateTime({
        width: 'long'
      });
      break;

    case 'PPPP':
    default:
      dateTimeFormat = formatLong.dateTime({
        width: 'full'
      });
      break;
  }

  return dateTimeFormat.replace('{{date}}', dateLongFormatter(datePattern, formatLong)).replace('{{time}}', timeLongFormatter(timePattern, formatLong));
}

var longFormatters = {
  p: timeLongFormatter,
  P: dateTimeLongFormatter
};
/* harmony default export */ var format_longFormatters = (longFormatters);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/protectedTokens/index.js
var protectedDayOfYearTokens = ['D', 'DD'];
var protectedWeekYearTokens = ['YY', 'YYYY'];
function isProtectedDayOfYearToken(token) {
  return protectedDayOfYearTokens.indexOf(token) !== -1;
}
function isProtectedWeekYearToken(token) {
  return protectedWeekYearTokens.indexOf(token) !== -1;
}
function throwProtectedError(token, format, input) {
  if (token === 'YYYY') {
    throw new RangeError("Use `yyyy` instead of `YYYY` (in `".concat(format, "`) for formatting years to the input `").concat(input, "`; see: https://git.io/fxCyr"));
  } else if (token === 'YY') {
    throw new RangeError("Use `yy` instead of `YY` (in `".concat(format, "`) for formatting years to the input `").concat(input, "`; see: https://git.io/fxCyr"));
  } else if (token === 'D') {
    throw new RangeError("Use `d` instead of `D` (in `".concat(format, "`) for formatting days of the month to the input `").concat(input, "`; see: https://git.io/fxCyr"));
  } else if (token === 'DD') {
    throw new RangeError("Use `dd` instead of `DD` (in `".concat(format, "`) for formatting days of the month to the input `").concat(input, "`; see: https://git.io/fxCyr"));
  }
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/format/index.js









 // This RegExp consists of three parts separated by `|`:
// - [yYQqMLwIdDecihHKkms]o matches any available ordinal number token
//   (one of the certain letters followed by `o`)
// - (\w)\1* matches any sequences of the same letter
// - '' matches two quote characters in a row
// - '(''|[^'])+('|$) matches anything surrounded by two quote characters ('),
//   except a single quote symbol, which ends the sequence.
//   Two quote characters do not end the sequence.
//   If there is no matching single quote
//   then the sequence will continue until the end of the string.
// - . matches any single character unmatched by previous parts of the RegExps

var formattingTokensRegExp = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g; // This RegExp catches symbols escaped by quotes, and also
// sequences of symbols P, p, and the combinations like `PPPPPPPppppp`

var longFormattingTokensRegExp = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g;
var escapedStringRegExp = /^'([^]*?)'?$/;
var doubleQuoteRegExp = /''/g;
var unescapedLatinCharacterRegExp = /[a-zA-Z]/;
/**
 * @name format
 * @category Common Helpers
 * @summary Format the date.
 *
 * @description
 * Return the formatted date string in the given format. The result may vary by locale.
 *
 * > ⚠️ Please note that the `format` tokens differ from Moment.js and other libraries.
 * > See: https://git.io/fxCyr
 *
 * The characters wrapped between two single quotes characters (') are escaped.
 * Two single quotes in a row, whether inside or outside a quoted sequence, represent a 'real' single quote.
 * (see the last example)
 *
 * Format of the string is based on Unicode Technical Standard #35:
 * https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table
 * with a few additions (see note 7 below the table).
 *
 * Accepted patterns:
 * | Unit                            | Pattern | Result examples                   | Notes |
 * |---------------------------------|---------|-----------------------------------|-------|
 * | Era                             | G..GGG  | AD, BC                            |       |
 * |                                 | GGGG    | Anno Domini, Before Christ        | 2     |
 * |                                 | GGGGG   | A, B                              |       |
 * | Calendar year                   | y       | 44, 1, 1900, 2017                 | 5     |
 * |                                 | yo      | 44th, 1st, 0th, 17th              | 5,7   |
 * |                                 | yy      | 44, 01, 00, 17                    | 5     |
 * |                                 | yyy     | 044, 001, 1900, 2017              | 5     |
 * |                                 | yyyy    | 0044, 0001, 1900, 2017            | 5     |
 * |                                 | yyyyy   | ...                               | 3,5   |
 * | Local week-numbering year       | Y       | 44, 1, 1900, 2017                 | 5     |
 * |                                 | Yo      | 44th, 1st, 1900th, 2017th         | 5,7   |
 * |                                 | YY      | 44, 01, 00, 17                    | 5,8   |
 * |                                 | YYY     | 044, 001, 1900, 2017              | 5     |
 * |                                 | YYYY    | 0044, 0001, 1900, 2017            | 5,8   |
 * |                                 | YYYYY   | ...                               | 3,5   |
 * | ISO week-numbering year         | R       | -43, 0, 1, 1900, 2017             | 5,7   |
 * |                                 | RR      | -43, 00, 01, 1900, 2017           | 5,7   |
 * |                                 | RRR     | -043, 000, 001, 1900, 2017        | 5,7   |
 * |                                 | RRRR    | -0043, 0000, 0001, 1900, 2017     | 5,7   |
 * |                                 | RRRRR   | ...                               | 3,5,7 |
 * | Extended year                   | u       | -43, 0, 1, 1900, 2017             | 5     |
 * |                                 | uu      | -43, 01, 1900, 2017               | 5     |
 * |                                 | uuu     | -043, 001, 1900, 2017             | 5     |
 * |                                 | uuuu    | -0043, 0001, 1900, 2017           | 5     |
 * |                                 | uuuuu   | ...                               | 3,5   |
 * | Quarter (formatting)            | Q       | 1, 2, 3, 4                        |       |
 * |                                 | Qo      | 1st, 2nd, 3rd, 4th                | 7     |
 * |                                 | QQ      | 01, 02, 03, 04                    |       |
 * |                                 | QQQ     | Q1, Q2, Q3, Q4                    |       |
 * |                                 | QQQQ    | 1st quarter, 2nd quarter, ...     | 2     |
 * |                                 | QQQQQ   | 1, 2, 3, 4                        | 4     |
 * | Quarter (stand-alone)           | q       | 1, 2, 3, 4                        |       |
 * |                                 | qo      | 1st, 2nd, 3rd, 4th                | 7     |
 * |                                 | qq      | 01, 02, 03, 04                    |       |
 * |                                 | qqq     | Q1, Q2, Q3, Q4                    |       |
 * |                                 | qqqq    | 1st quarter, 2nd quarter, ...     | 2     |
 * |                                 | qqqqq   | 1, 2, 3, 4                        | 4     |
 * | Month (formatting)              | M       | 1, 2, ..., 12                     |       |
 * |                                 | Mo      | 1st, 2nd, ..., 12th               | 7     |
 * |                                 | MM      | 01, 02, ..., 12                   |       |
 * |                                 | MMM     | Jan, Feb, ..., Dec                |       |
 * |                                 | MMMM    | January, February, ..., December  | 2     |
 * |                                 | MMMMM   | J, F, ..., D                      |       |
 * | Month (stand-alone)             | L       | 1, 2, ..., 12                     |       |
 * |                                 | Lo      | 1st, 2nd, ..., 12th               | 7     |
 * |                                 | LL      | 01, 02, ..., 12                   |       |
 * |                                 | LLL     | Jan, Feb, ..., Dec                |       |
 * |                                 | LLLL    | January, February, ..., December  | 2     |
 * |                                 | LLLLL   | J, F, ..., D                      |       |
 * | Local week of year              | w       | 1, 2, ..., 53                     |       |
 * |                                 | wo      | 1st, 2nd, ..., 53th               | 7     |
 * |                                 | ww      | 01, 02, ..., 53                   |       |
 * | ISO week of year                | I       | 1, 2, ..., 53                     | 7     |
 * |                                 | Io      | 1st, 2nd, ..., 53th               | 7     |
 * |                                 | II      | 01, 02, ..., 53                   | 7     |
 * | Day of month                    | d       | 1, 2, ..., 31                     |       |
 * |                                 | do      | 1st, 2nd, ..., 31st               | 7     |
 * |                                 | dd      | 01, 02, ..., 31                   |       |
 * | Day of year                     | D       | 1, 2, ..., 365, 366               | 9     |
 * |                                 | Do      | 1st, 2nd, ..., 365th, 366th       | 7     |
 * |                                 | DD      | 01, 02, ..., 365, 366             | 9     |
 * |                                 | DDD     | 001, 002, ..., 365, 366           |       |
 * |                                 | DDDD    | ...                               | 3     |
 * | Day of week (formatting)        | E..EEE  | Mon, Tue, Wed, ..., Sun           |       |
 * |                                 | EEEE    | Monday, Tuesday, ..., Sunday      | 2     |
 * |                                 | EEEEE   | M, T, W, T, F, S, S               |       |
 * |                                 | EEEEEE  | Mo, Tu, We, Th, Fr, Sa, Su        |       |
 * | ISO day of week (formatting)    | i       | 1, 2, 3, ..., 7                   | 7     |
 * |                                 | io      | 1st, 2nd, ..., 7th                | 7     |
 * |                                 | ii      | 01, 02, ..., 07                   | 7     |
 * |                                 | iii     | Mon, Tue, Wed, ..., Sun           | 7     |
 * |                                 | iiii    | Monday, Tuesday, ..., Sunday      | 2,7   |
 * |                                 | iiiii   | M, T, W, T, F, S, S               | 7     |
 * |                                 | iiiiii  | Mo, Tu, We, Th, Fr, Sa, Su        | 7     |
 * | Local day of week (formatting)  | e       | 2, 3, 4, ..., 1                   |       |
 * |                                 | eo      | 2nd, 3rd, ..., 1st                | 7     |
 * |                                 | ee      | 02, 03, ..., 01                   |       |
 * |                                 | eee     | Mon, Tue, Wed, ..., Sun           |       |
 * |                                 | eeee    | Monday, Tuesday, ..., Sunday      | 2     |
 * |                                 | eeeee   | M, T, W, T, F, S, S               |       |
 * |                                 | eeeeee  | Mo, Tu, We, Th, Fr, Sa, Su        |       |
 * | Local day of week (stand-alone) | c       | 2, 3, 4, ..., 1                   |       |
 * |                                 | co      | 2nd, 3rd, ..., 1st                | 7     |
 * |                                 | cc      | 02, 03, ..., 01                   |       |
 * |                                 | ccc     | Mon, Tue, Wed, ..., Sun           |       |
 * |                                 | cccc    | Monday, Tuesday, ..., Sunday      | 2     |
 * |                                 | ccccc   | M, T, W, T, F, S, S               |       |
 * |                                 | cccccc  | Mo, Tu, We, Th, Fr, Sa, Su        |       |
 * | AM, PM                          | a..aa   | AM, PM                            |       |
 * |                                 | aaa     | am, pm                            |       |
 * |                                 | aaaa    | a.m., p.m.                        | 2     |
 * |                                 | aaaaa   | a, p                              |       |
 * | AM, PM, noon, midnight          | b..bb   | AM, PM, noon, midnight            |       |
 * |                                 | bbb     | am, pm, noon, midnight            |       |
 * |                                 | bbbb    | a.m., p.m., noon, midnight        | 2     |
 * |                                 | bbbbb   | a, p, n, mi                       |       |
 * | Flexible day period             | B..BBB  | at night, in the morning, ...     |       |
 * |                                 | BBBB    | at night, in the morning, ...     | 2     |
 * |                                 | BBBBB   | at night, in the morning, ...     |       |
 * | Hour [1-12]                     | h       | 1, 2, ..., 11, 12                 |       |
 * |                                 | ho      | 1st, 2nd, ..., 11th, 12th         | 7     |
 * |                                 | hh      | 01, 02, ..., 11, 12               |       |
 * | Hour [0-23]                     | H       | 0, 1, 2, ..., 23                  |       |
 * |                                 | Ho      | 0th, 1st, 2nd, ..., 23rd          | 7     |
 * |                                 | HH      | 00, 01, 02, ..., 23               |       |
 * | Hour [0-11]                     | K       | 1, 2, ..., 11, 0                  |       |
 * |                                 | Ko      | 1st, 2nd, ..., 11th, 0th          | 7     |
 * |                                 | KK      | 01, 02, ..., 11, 00               |       |
 * | Hour [1-24]                     | k       | 24, 1, 2, ..., 23                 |       |
 * |                                 | ko      | 24th, 1st, 2nd, ..., 23rd         | 7     |
 * |                                 | kk      | 24, 01, 02, ..., 23               |       |
 * | Minute                          | m       | 0, 1, ..., 59                     |       |
 * |                                 | mo      | 0th, 1st, ..., 59th               | 7     |
 * |                                 | mm      | 00, 01, ..., 59                   |       |
 * | Second                          | s       | 0, 1, ..., 59                     |       |
 * |                                 | so      | 0th, 1st, ..., 59th               | 7     |
 * |                                 | ss      | 00, 01, ..., 59                   |       |
 * | Fraction of second              | S       | 0, 1, ..., 9                      |       |
 * |                                 | SS      | 00, 01, ..., 99                   |       |
 * |                                 | SSS     | 000, 001, ..., 999                |       |
 * |                                 | SSSS    | ...                               | 3     |
 * | Timezone (ISO-8601 w/ Z)        | X       | -08, +0530, Z                     |       |
 * |                                 | XX      | -0800, +0530, Z                   |       |
 * |                                 | XXX     | -08:00, +05:30, Z                 |       |
 * |                                 | XXXX    | -0800, +0530, Z, +123456          | 2     |
 * |                                 | XXXXX   | -08:00, +05:30, Z, +12:34:56      |       |
 * | Timezone (ISO-8601 w/o Z)       | x       | -08, +0530, +00                   |       |
 * |                                 | xx      | -0800, +0530, +0000               |       |
 * |                                 | xxx     | -08:00, +05:30, +00:00            | 2     |
 * |                                 | xxxx    | -0800, +0530, +0000, +123456      |       |
 * |                                 | xxxxx   | -08:00, +05:30, +00:00, +12:34:56 |       |
 * | Timezone (GMT)                  | O...OOO | GMT-8, GMT+5:30, GMT+0            |       |
 * |                                 | OOOO    | GMT-08:00, GMT+05:30, GMT+00:00   | 2     |
 * | Timezone (specific non-locat.)  | z...zzz | GMT-8, GMT+5:30, GMT+0            | 6     |
 * |                                 | zzzz    | GMT-08:00, GMT+05:30, GMT+00:00   | 2,6   |
 * | Seconds timestamp               | t       | 512969520                         | 7     |
 * |                                 | tt      | ...                               | 3,7   |
 * | Milliseconds timestamp          | T       | 512969520900                      | 7     |
 * |                                 | TT      | ...                               | 3,7   |
 * | Long localized date             | P       | 04/29/1453                        | 7     |
 * |                                 | PP      | Apr 29, 1453                      | 7     |
 * |                                 | PPP     | April 29th, 1453                  | 7     |
 * |                                 | PPPP    | Friday, April 29th, 1453          | 2,7   |
 * | Long localized time             | p       | 12:00 AM                          | 7     |
 * |                                 | pp      | 12:00:00 AM                       | 7     |
 * |                                 | ppp     | 12:00:00 AM GMT+2                 | 7     |
 * |                                 | pppp    | 12:00:00 AM GMT+02:00             | 2,7   |
 * | Combination of date and time    | Pp      | 04/29/1453, 12:00 AM              | 7     |
 * |                                 | PPpp    | Apr 29, 1453, 12:00:00 AM         | 7     |
 * |                                 | PPPppp  | April 29th, 1453 at ...           | 7     |
 * |                                 | PPPPpppp| Friday, April 29th, 1453 at ...   | 2,7   |
 * Notes:
 * 1. "Formatting" units (e.g. formatting quarter) in the default en-US locale
 *    are the same as "stand-alone" units, but are different in some languages.
 *    "Formatting" units are declined according to the rules of the language
 *    in the context of a date. "Stand-alone" units are always nominative singular:
 *
 *    `format(new Date(2017, 10, 6), 'do LLLL', {locale: cs}) //=> '6. listopad'`
 *
 *    `format(new Date(2017, 10, 6), 'do MMMM', {locale: cs}) //=> '6. listopadu'`
 *
 * 2. Any sequence of the identical letters is a pattern, unless it is escaped by
 *    the single quote characters (see below).
 *    If the sequence is longer than listed in table (e.g. `EEEEEEEEEEE`)
 *    the output will be the same as default pattern for this unit, usually
 *    the longest one (in case of ISO weekdays, `EEEE`). Default patterns for units
 *    are marked with "2" in the last column of the table.
 *
 *    `format(new Date(2017, 10, 6), 'MMM') //=> 'Nov'`
 *
 *    `format(new Date(2017, 10, 6), 'MMMM') //=> 'November'`
 *
 *    `format(new Date(2017, 10, 6), 'MMMMM') //=> 'N'`
 *
 *    `format(new Date(2017, 10, 6), 'MMMMMM') //=> 'November'`
 *
 *    `format(new Date(2017, 10, 6), 'MMMMMMM') //=> 'November'`
 *
 * 3. Some patterns could be unlimited length (such as `yyyyyyyy`).
 *    The output will be padded with zeros to match the length of the pattern.
 *
 *    `format(new Date(2017, 10, 6), 'yyyyyyyy') //=> '00002017'`
 *
 * 4. `QQQQQ` and `qqqqq` could be not strictly numerical in some locales.
 *    These tokens represent the shortest form of the quarter.
 *
 * 5. The main difference between `y` and `u` patterns are B.C. years:
 *
 *    | Year | `y` | `u` |
 *    |------|-----|-----|
 *    | AC 1 |   1 |   1 |
 *    | BC 1 |   1 |   0 |
 *    | BC 2 |   2 |  -1 |
 *
 *    Also `yy` always returns the last two digits of a year,
 *    while `uu` pads single digit years to 2 characters and returns other years unchanged:
 *
 *    | Year | `yy` | `uu` |
 *    |------|------|------|
 *    | 1    |   01 |   01 |
 *    | 14   |   14 |   14 |
 *    | 376  |   76 |  376 |
 *    | 1453 |   53 | 1453 |
 *
 *    The same difference is true for local and ISO week-numbering years (`Y` and `R`),
 *    except local week-numbering years are dependent on `options.weekStartsOn`
 *    and `options.firstWeekContainsDate` (compare [getISOWeekYear]{@link https://date-fns.org/docs/getISOWeekYear}
 *    and [getWeekYear]{@link https://date-fns.org/docs/getWeekYear}).
 *
 * 6. Specific non-location timezones are currently unavailable in `date-fns`,
 *    so right now these tokens fall back to GMT timezones.
 *
 * 7. These patterns are not in the Unicode Technical Standard #35:
 *    - `i`: ISO day of week
 *    - `I`: ISO week of year
 *    - `R`: ISO week-numbering year
 *    - `t`: seconds timestamp
 *    - `T`: milliseconds timestamp
 *    - `o`: ordinal number modifier
 *    - `P`: long localized date
 *    - `p`: long localized time
 *
 * 8. `YY` and `YYYY` tokens represent week-numbering years but they are often confused with years.
 *    You should enable `options.useAdditionalWeekYearTokens` to use them. See: https://git.io/fxCyr
 *
 * 9. `D` and `DD` tokens represent days of the year but they are often confused with days of the month.
 *    You should enable `options.useAdditionalDayOfYearTokens` to use them. See: https://git.io/fxCyr
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * - The second argument is now required for the sake of explicitness.
 *
 *   ```javascript
 *   // Before v2.0.0
 *   format(new Date(2016, 0, 1))
 *
 *   // v2.0.0 onward
 *   format(new Date(2016, 0, 1), "yyyy-MM-dd'T'HH:mm:ss.SSSxxx")
 *   ```
 *
 * - New format string API for `format` function
 *   which is based on [Unicode Technical Standard #35](https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table).
 *   See [this post](https://blog.date-fns.org/post/unicode-tokens-in-date-fns-v2-sreatyki91jg) for more details.
 *
 * - Characters are now escaped using single quote symbols (`'`) instead of square brackets.
 *
 * @param {Date|Number} date - the original date
 * @param {String} format - the string of tokens
 * @param {Object} [options] - an object with options.
 * @param {Locale} [options.locale=defaultLocale] - the locale object. See [Locale]{@link https://date-fns.org/docs/Locale}
 * @param {0|1|2|3|4|5|6} [options.weekStartsOn=0] - the index of the first day of the week (0 - Sunday)
 * @param {Number} [options.firstWeekContainsDate=1] - the day of January, which is
 * @param {Boolean} [options.useAdditionalWeekYearTokens=false] - if true, allows usage of the week-numbering year tokens `YY` and `YYYY`;
 *   see: https://git.io/fxCyr
 * @param {Boolean} [options.useAdditionalDayOfYearTokens=false] - if true, allows usage of the day of year tokens `D` and `DD`;
 *   see: https://git.io/fxCyr
 * @returns {String} the formatted date string
 * @throws {TypeError} 2 arguments required
 * @throws {RangeError} `date` must not be Invalid Date
 * @throws {RangeError} `options.locale` must contain `localize` property
 * @throws {RangeError} `options.locale` must contain `formatLong` property
 * @throws {RangeError} `options.weekStartsOn` must be between 0 and 6
 * @throws {RangeError} `options.firstWeekContainsDate` must be between 1 and 7
 * @throws {RangeError} use `yyyy` instead of `YYYY` for formatting years using [format provided] to the input [input provided]; see: https://git.io/fxCyr
 * @throws {RangeError} use `yy` instead of `YY` for formatting years using [format provided] to the input [input provided]; see: https://git.io/fxCyr
 * @throws {RangeError} use `d` instead of `D` for formatting days of the month using [format provided] to the input [input provided]; see: https://git.io/fxCyr
 * @throws {RangeError} use `dd` instead of `DD` for formatting days of the month using [format provided] to the input [input provided]; see: https://git.io/fxCyr
 * @throws {RangeError} format string contains an unescaped latin alphabet character
 *
 * @example
 * // Represent 11 February 2014 in middle-endian format:
 * var result = format(new Date(2014, 1, 11), 'MM/dd/yyyy')
 * //=> '02/11/2014'
 *
 * @example
 * // Represent 2 July 2014 in Esperanto:
 * import { eoLocale } from 'date-fns/locale/eo'
 * var result = format(new Date(2014, 6, 2), "do 'de' MMMM yyyy", {
 *   locale: eoLocale
 * })
 * //=> '2-a de julio 2014'
 *
 * @example
 * // Escape string by single quote characters:
 * var result = format(new Date(2014, 6, 2, 15), "h 'o''clock'")
 * //=> "3 o'clock"
 */

function format_format(dirtyDate, dirtyFormatStr, dirtyOptions) {
  requiredArgs(2, arguments);
  var formatStr = String(dirtyFormatStr);
  var options = dirtyOptions || {};
  var locale = options.locale || en_US;
  var localeFirstWeekContainsDate = locale.options && locale.options.firstWeekContainsDate;
  var defaultFirstWeekContainsDate = localeFirstWeekContainsDate == null ? 1 : toInteger(localeFirstWeekContainsDate);
  var firstWeekContainsDate = options.firstWeekContainsDate == null ? defaultFirstWeekContainsDate : toInteger(options.firstWeekContainsDate); // Test if weekStartsOn is between 1 and 7 _and_ is not NaN

  if (!(firstWeekContainsDate >= 1 && firstWeekContainsDate <= 7)) {
    throw new RangeError('firstWeekContainsDate must be between 1 and 7 inclusively');
  }

  var localeWeekStartsOn = locale.options && locale.options.weekStartsOn;
  var defaultWeekStartsOn = localeWeekStartsOn == null ? 0 : toInteger(localeWeekStartsOn);
  var weekStartsOn = options.weekStartsOn == null ? defaultWeekStartsOn : toInteger(options.weekStartsOn); // Test if weekStartsOn is between 0 and 6 _and_ is not NaN

  if (!(weekStartsOn >= 0 && weekStartsOn <= 6)) {
    throw new RangeError('weekStartsOn must be between 0 and 6 inclusively');
  }

  if (!locale.localize) {
    throw new RangeError('locale must contain localize property');
  }

  if (!locale.formatLong) {
    throw new RangeError('locale must contain formatLong property');
  }

  var originalDate = toDate(dirtyDate);

  if (!isValid(originalDate)) {
    throw new RangeError('Invalid time value');
  } // Convert the date in system timezone to the same date in UTC+00:00 timezone.
  // This ensures that when UTC functions will be implemented, locales will be compatible with them.
  // See an issue about UTC functions: https://github.com/date-fns/date-fns/issues/376


  var timezoneOffset = getTimezoneOffsetInMilliseconds(originalDate);
  var utcDate = subMilliseconds(originalDate, timezoneOffset);
  var formatterOptions = {
    firstWeekContainsDate: firstWeekContainsDate,
    weekStartsOn: weekStartsOn,
    locale: locale,
    _originalDate: originalDate
  };
  var result = formatStr.match(longFormattingTokensRegExp).map(function (substring) {
    var firstCharacter = substring[0];

    if (firstCharacter === 'p' || firstCharacter === 'P') {
      var longFormatter = format_longFormatters[firstCharacter];
      return longFormatter(substring, locale.formatLong, formatterOptions);
    }

    return substring;
  }).join('').match(formattingTokensRegExp).map(function (substring) {
    // Replace two single quote characters with one single quote character
    if (substring === "''") {
      return "'";
    }

    var firstCharacter = substring[0];

    if (firstCharacter === "'") {
      return cleanEscapedString(substring);
    }

    var formatter = format_formatters[firstCharacter];

    if (formatter) {
      if (!options.useAdditionalWeekYearTokens && isProtectedWeekYearToken(substring)) {
        throwProtectedError(substring, dirtyFormatStr, dirtyDate);
      }

      if (!options.useAdditionalDayOfYearTokens && isProtectedDayOfYearToken(substring)) {
        throwProtectedError(substring, dirtyFormatStr, dirtyDate);
      }

      return formatter(utcDate, substring, locale.localize, formatterOptions);
    }

    if (firstCharacter.match(unescapedLatinCharacterRegExp)) {
      throw new RangeError('Format string contains an unescaped latin alphabet character `' + firstCharacter + '`');
    }

    return substring;
  }).join('');
  return result;
}

function cleanEscapedString(input) {
  return input.match(escapedStringRegExp)[1].replace(doubleQuoteRegExp, "'");
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/zh-CN/_lib/formatDistance/index.js
var formatDistance_formatDistanceLocale = {
  lessThanXSeconds: {
    one: '不到 1 秒',
    other: '不到 {{count}} 秒'
  },
  xSeconds: {
    one: '1 秒',
    other: '{{count}} 秒'
  },
  halfAMinute: '半分钟',
  lessThanXMinutes: {
    one: '不到 1 分钟',
    other: '不到 {{count}} 分钟'
  },
  xMinutes: {
    one: '1 分钟',
    other: '{{count}} 分钟'
  },
  xHours: {
    one: '1 小时',
    other: '{{count}} 小时'
  },
  aboutXHours: {
    one: '大约 1 小时',
    other: '大约 {{count}} 小时'
  },
  xDays: {
    one: '1 天',
    other: '{{count}} 天'
  },
  aboutXWeeks: {
    one: '大约 1 个星期',
    other: '大约 {{count}} 个星期'
  },
  xWeeks: {
    one: '1 个星期',
    other: '{{count}} 个星期'
  },
  aboutXMonths: {
    one: '大约 1 个月',
    other: '大约 {{count}} 个月'
  },
  xMonths: {
    one: '1 个月',
    other: '{{count}} 个月'
  },
  aboutXYears: {
    one: '大约 1 年',
    other: '大约 {{count}} 年'
  },
  xYears: {
    one: '1 年',
    other: '{{count}} 年'
  },
  overXYears: {
    one: '超过 1 年',
    other: '超过 {{count}} 年'
  },
  almostXYears: {
    one: '将近 1 年',
    other: '将近 {{count}} 年'
  }
};
function formatDistance_formatDistance(token, count, options) {
  options = options || {};
  var result;

  if (typeof formatDistance_formatDistanceLocale[token] === 'string') {
    result = formatDistance_formatDistanceLocale[token];
  } else if (count === 1) {
    result = formatDistance_formatDistanceLocale[token].one;
  } else {
    result = formatDistance_formatDistanceLocale[token].other.replace('{{count}}', count);
  }

  if (options.addSuffix) {
    if (options.comparison > 0) {
      return result + '内';
    } else {
      return result + '前';
    }
  }

  return result;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/zh-CN/_lib/formatLong/index.js

var formatLong_dateFormats = {
  full: "y'年'M'月'd'日' EEEE",
  long: "y'年'M'月'd'日'",
  medium: 'yyyy-MM-dd',
  short: 'yy-MM-dd'
};
var formatLong_timeFormats = {
  full: 'zzzz a h:mm:ss',
  long: 'z a h:mm:ss',
  medium: 'a h:mm:ss',
  short: 'a h:mm'
};
var formatLong_dateTimeFormats = {
  full: '{{date}} {{time}}',
  long: '{{date}} {{time}}',
  medium: '{{date}} {{time}}',
  short: '{{date}} {{time}}'
};
var formatLong_formatLong = {
  date: buildFormatLongFn({
    formats: formatLong_dateFormats,
    defaultWidth: 'full'
  }),
  time: buildFormatLongFn({
    formats: formatLong_timeFormats,
    defaultWidth: 'full'
  }),
  dateTime: buildFormatLongFn({
    formats: formatLong_dateTimeFormats,
    defaultWidth: 'full'
  })
};
/* harmony default export */ var zh_CN_lib_formatLong = (formatLong_formatLong);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/_lib/isSameUTCWeek/index.js

 // This function will be a part of public API when UTC function will be implemented.
// See issue: https://github.com/date-fns/date-fns/issues/376

function isSameUTCWeek(dirtyDateLeft, dirtyDateRight, options) {
  requiredArgs(2, arguments);
  var dateLeftStartOfWeek = startOfUTCWeek(dirtyDateLeft, options);
  var dateRightStartOfWeek = startOfUTCWeek(dirtyDateRight, options);
  return dateLeftStartOfWeek.getTime() === dateRightStartOfWeek.getTime();
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/zh-CN/_lib/formatRelative/index.js


function checkWeek(_date, _baseDate, _options, baseFormat) {
  if (isSameUTCWeek(_date, _baseDate, _options)) {
    return baseFormat; // in same week
  } else if (_date.getTime() > _baseDate.getTime()) {
    return "'下个'" + baseFormat; // in next week
  }

  return "'上个'" + baseFormat; // in last week
}

var formatRelative_formatRelativeLocale = {
  lastWeek: checkWeek,
  // days before yesterday, maybe in this week or last week
  yesterday: "'昨天' p",
  today: "'今天' p",
  tomorrow: "'明天' p",
  nextWeek: checkWeek,
  // days after tomorrow, maybe in this week or next week
  other: 'PP p'
};
function formatRelative_formatRelative(token, _date, _baseDate, _options) {
  var format = formatRelative_formatRelativeLocale[token];

  if (typeof format === 'function') {
    return format(_date, _baseDate, _options, 'eeee p');
  }

  return format;
}
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/zh-CN/_lib/localize/index.js

var localize_eraValues = {
  narrow: ['前', '公元'],
  abbreviated: ['前', '公元'],
  wide: ['公元前', '公元']
};
var localize_quarterValues = {
  narrow: ['1', '2', '3', '4'],
  abbreviated: ['第一季', '第二季', '第三季', '第四季'],
  wide: ['第一季度', '第二季度', '第三季度', '第四季度']
};
var localize_monthValues = {
  narrow: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'],
  abbreviated: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  wide: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
};
var localize_dayValues = {
  narrow: ['日', '一', '二', '三', '四', '五', '六'],
  short: ['日', '一', '二', '三', '四', '五', '六'],
  abbreviated: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
  wide: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
};
var localize_dayPeriodValues = {
  narrow: {
    am: '上',
    pm: '下',
    midnight: '凌晨',
    noon: '午',
    morning: '早',
    afternoon: '下午',
    evening: '晚',
    night: '夜'
  },
  abbreviated: {
    am: '上午',
    pm: '下午',
    midnight: '凌晨',
    noon: '中午',
    morning: '早晨',
    afternoon: '中午',
    evening: '晚上',
    night: '夜间'
  },
  wide: {
    am: '上午',
    pm: '下午',
    midnight: '凌晨',
    noon: '中午',
    morning: '早晨',
    afternoon: '中午',
    evening: '晚上',
    night: '夜间'
  }
};
var localize_formattingDayPeriodValues = {
  narrow: {
    am: '上',
    pm: '下',
    midnight: '凌晨',
    noon: '午',
    morning: '早',
    afternoon: '下午',
    evening: '晚',
    night: '夜'
  },
  abbreviated: {
    am: '上午',
    pm: '下午',
    midnight: '凌晨',
    noon: '中午',
    morning: '早晨',
    afternoon: '中午',
    evening: '晚上',
    night: '夜间'
  },
  wide: {
    am: '上午',
    pm: '下午',
    midnight: '凌晨',
    noon: '中午',
    morning: '早晨',
    afternoon: '中午',
    evening: '晚上',
    night: '夜间'
  }
};

function localize_ordinalNumber(dirtyNumber, dirtyOptions) {
  // If ordinal numbers depend on context, for example,
  // if they are different for different grammatical genders,
  // use `options.unit`:
  //
  //   var options = dirtyOptions || {}
  //   var unit = String(options.unit)
  //
  // where `unit` can be 'year', 'quarter', 'month', 'week', 'date', 'dayOfYear',
  // 'day', 'hour', 'minute', 'second'
  var number = Number(dirtyNumber);
  var options = dirtyOptions || {};
  var unit = String(options.unit);

  switch (unit) {
    case 'date':
      return number.toString() + '日';

    case 'hour':
      return number.toString() + '时';

    case 'minute':
      return number.toString() + '分';

    case 'second':
      return number.toString() + '秒';

    default:
      return '第 ' + number.toString();
  }
}

var _lib_localize_localize = {
  ordinalNumber: localize_ordinalNumber,
  era: buildLocalizeFn({
    values: localize_eraValues,
    defaultWidth: 'wide'
  }),
  quarter: buildLocalizeFn({
    values: localize_quarterValues,
    defaultWidth: 'wide',
    argumentCallback: function (quarter) {
      return Number(quarter) - 1;
    }
  }),
  month: buildLocalizeFn({
    values: localize_monthValues,
    defaultWidth: 'wide'
  }),
  day: buildLocalizeFn({
    values: localize_dayValues,
    defaultWidth: 'wide'
  }),
  dayPeriod: buildLocalizeFn({
    values: localize_dayPeriodValues,
    defaultWidth: 'wide',
    formattingValues: localize_formattingDayPeriodValues,
    defaultFormattingWidth: 'wide'
  })
};
/* harmony default export */ var zh_CN_lib_localize = (_lib_localize_localize);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/zh-CN/_lib/match/index.js


var match_matchOrdinalNumberPattern = /^(第\s*)?\d+(日|时|分|秒)?/i;
var match_parseOrdinalNumberPattern = /\d+/i;
var match_matchEraPatterns = {
  narrow: /^(前)/i,
  abbreviated: /^(前)/i,
  wide: /^(公元前|公元)/i
};
var match_parseEraPatterns = {
  any: [/^(前)/i, /^(公元)/i]
};
var match_matchQuarterPatterns = {
  narrow: /^[1234]/i,
  abbreviated: /^第[一二三四]刻/i,
  wide: /^第[一二三四]刻钟/i
};
var match_parseQuarterPatterns = {
  any: [/(1|一)/i, /(2|二)/i, /(3|三)/i, /(4|四)/i]
};
var match_matchMonthPatterns = {
  narrow: /^(一|二|三|四|五|六|七|八|九|十[二一])/i,
  abbreviated: /^(一|二|三|四|五|六|七|八|九|十[二一]|\d|1[12])月/i,
  wide: /^(一|二|三|四|五|六|七|八|九|十[二一])月/i
};
var match_parseMonthPatterns = {
  narrow: [/^一/i, /^二/i, /^三/i, /^四/i, /^五/i, /^六/i, /^七/i, /^八/i, /^九/i, /^十(?!(一|二))/i, /^十一/i, /^十二/i],
  any: [/^一|1/i, /^二|2/i, /^三|3/i, /^四|4/i, /^五|5/i, /^六|6/i, /^七|7/i, /^八|8/i, /^九|9/i, /^十(?!(一|二))|10/i, /^十一|11/i, /^十二|12/i]
};
var match_matchDayPatterns = {
  narrow: /^[一二三四五六日]/i,
  short: /^[一二三四五六日]/i,
  abbreviated: /^周[一二三四五六日]/i,
  wide: /^星期[一二三四五六日]/i
};
var match_parseDayPatterns = {
  any: [/日/i, /一/i, /二/i, /三/i, /四/i, /五/i, /六/i]
};
var match_matchDayPeriodPatterns = {
  any: /^(上午?|下午?|午夜|[中正]午|早上?|下午|晚上?|凌晨|)/i
};
var match_parseDayPeriodPatterns = {
  any: {
    am: /^上午?/i,
    pm: /^下午?/i,
    midnight: /^午夜/i,
    noon: /^[中正]午/i,
    morning: /^早上/i,
    afternoon: /^下午/i,
    evening: /^晚上?/i,
    night: /^凌晨/i
  }
};
var _lib_match_match = {
  ordinalNumber: buildMatchPatternFn({
    matchPattern: match_matchOrdinalNumberPattern,
    parsePattern: match_parseOrdinalNumberPattern,
    valueCallback: function (value) {
      return parseInt(value, 10);
    }
  }),
  era: buildMatchFn({
    matchPatterns: match_matchEraPatterns,
    defaultMatchWidth: 'wide',
    parsePatterns: match_parseEraPatterns,
    defaultParseWidth: 'any'
  }),
  quarter: buildMatchFn({
    matchPatterns: match_matchQuarterPatterns,
    defaultMatchWidth: 'wide',
    parsePatterns: match_parseQuarterPatterns,
    defaultParseWidth: 'any',
    valueCallback: function (index) {
      return index + 1;
    }
  }),
  month: buildMatchFn({
    matchPatterns: match_matchMonthPatterns,
    defaultMatchWidth: 'wide',
    parsePatterns: match_parseMonthPatterns,
    defaultParseWidth: 'any'
  }),
  day: buildMatchFn({
    matchPatterns: match_matchDayPatterns,
    defaultMatchWidth: 'wide',
    parsePatterns: match_parseDayPatterns,
    defaultParseWidth: 'any'
  }),
  dayPeriod: buildMatchFn({
    matchPatterns: match_matchDayPeriodPatterns,
    defaultMatchWidth: 'any',
    parsePatterns: match_parseDayPeriodPatterns,
    defaultParseWidth: 'any'
  })
};
/* harmony default export */ var zh_CN_lib_match = (_lib_match_match);
// CONCATENATED MODULE: ./node_modules/_date-fns@2.28.0@date-fns/esm/locale/zh-CN/index.js





/**
 * @type {Locale}
 * @category Locales
 * @summary Chinese Simplified locale.
 * @language Chinese Simplified
 * @iso-639-2 zho
 * @author Changyu Geng [@KingMario]{@link https://github.com/KingMario}
 * @author Song Shuoyun [@fnlctrl]{@link https://github.com/fnlctrl}
 * @author sabrinaM [@sabrinamiao]{@link https://github.com/sabrinamiao}
 * @author Carney Wu [@cubicwork]{@link https://github.com/cubicwork}
 * @author Terrence Lam [@skyuplam]{@link https://github.com/skyuplam}
 */

var zh_CN_locale = {
  code: 'zh-CN',
  formatDistance: formatDistance_formatDistance,
  formatLong: zh_CN_lib_formatLong,
  formatRelative: formatRelative_formatRelative,
  localize: zh_CN_lib_localize,
  match: zh_CN_lib_match,
  options: {
    weekStartsOn: 1
    /* Monday */
    ,
    firstWeekContainsDate: 4
  }
};
/* harmony default export */ var locale_zh_CN = (zh_CN_locale);
// CONCATENATED MODULE: ./packages/gantt/src/gantt/utils/lib.js
/* eslint-disable */



// toNum
function toNum(num) {
  if (null === num || !0 === num || !1 === num) return NaN;
  var e = Number(num);
  return isNaN(e) ? e : e < 0 ? Math.ceil(e) : Math.floor(e);
}

// 时间差工具
const dateDiffObj = {
  year: differenceInYears,
  month: differenceInMonths,
  week: differenceInWeeks,
  day: differenceInDays,
  hour: differenceInHours,
};

// 时间增加工具
const dateObj = {
  year: addYears,
  month: addMonths,
  week: addWeeks,
  day: addDays,
  hour: addHours,
};

// 本地数据管理
class lib_LocalData {
  constructor(dispatch, update) {
    this._dispatch = dispatch;
    this._update = update;
    this._cache = [];
  }
  init(props) {
    const { tasks, links, start, end } = props;
    this._data = this._data || {};

    if (this._cache.tasks !== tasks) {
      this._data.taks = tasks;
      this._data.tasksMap = getTasksMap(tasks);
    }
    if (this._cache.links !== links) {
      this._data.links = links;
    }
    this._cache = {
      links: links,
      tasks: tasks,
    };
    if (!(start && end)) {
      this._autoScale = true;
    }
    this._base = Object.assign({}, props);
    this._data.scales = null;
    this._data.scales = this.calcScales(start, end);
    this.initStore();
    this.update({
      tasksMap: this._data.tasksMap,
      links: this._data.links,
      scales: this._data.scales,
    });
  }

  calcScales(start, end) {
    const { scales, cellWidth, scaleHeight } = this._base;
    let startTime = start;
    let endTime = end;
    if (this._autoScale) {
      autoScale(this._data.tasksMap, (task) => {
        if (!startTime || task.start_date <= startTime) {
          startTime = task.start_date;
        }
        if (!endTime || task.end_date >= endTime) {
          endTime = task.end_date;
        }
      });
    }
    startTime
      ? start !== startTime && (startTime = addDays(startTime, -1))
      : (startTime = new Date());
    endTime
      ? end !== endTime && (endTime = addDays(endTime, 1))
      : (endTime = addDays(startTime, 30));
    if (this._data.scales && startTime === start && endTime === end) {
      return null;
    } else {
      return calcScale(startTime, endTime, cellWidth, scaleHeight, scales);
    }
  }

  initStore() {
    const { scales, tasksMap } = this._data;
    this.state = {
      tasksMap: tasksMap,
      tasks: [],
      links: [],
      scales: scales,
    };
  }

  update(data) {
    if (data.tasksMap) {
      this._data.tasksMap = data.tasksMap;
      data.tasks = initTask(this._data.tasksMap);
    }
    if (data.scales) {
      this._data.scales = data.scales;
    }
    if (data.tasks) {
      this._data.tasks = this.calcTasks(data.tasks);
      data.links = data.links || this._data.links;
    }
    if (data.links) {
      this._data.links = this.calcLinks(data.links);
    }
    this.updateStore(data);
  }

  updateStore(data) {
    const state = this.state;
    let oldData = this._data;
    let newData = data;
    for (const key in newData) {
      if (newData[key] && state[key]) {
        state[key] = oldData[key];
      }
    }
  }

  calcTasks(tasks) {
    const { cellHeight, cellWidth } = this._base;
    return (tasks || initTask(this._data.tasksMap)).map((task, index) => {
      return genTask(task, index, cellWidth, cellHeight, this._data.scales);
    });
  }

  calcLinks(links) {
    const { tasksMap } = this._data;
    return (links || this._data.links)
      .map((link) => {
        const source = tasksMap[link.source];
        const target = tasksMap[link.target];
        return genLink(link, source, target, this._base.cellHeight);
      })
      .filter((task) => task !== null);
  }

  dispatch(action, data, flag) {
    if (!flag) {
      this._dispatch(action, data);
    }
  }
  getTask(task) {
    return this._data.tasksMap[task];
  }

  updateScales() {
    const scales = this._data.scales;
    if (this._autoScale) {
      return this.calcScales(scales.start, scales.end);
    }
  }

  updateLink(id, data, flag) {
    if (data.id) {
      delete (data = Object.assign(
        {
          ID: data.id,
        },
        data
      )).id;
    }
    this.action(id, 'update-link', data, flag);
  }

  updateTask(id, data, flag) {
    if (data.id) {
      delete (data = Object.assign(
        {
          ID: data.id,
        },
        data
      )).id;
    }
    this.action(id, 'update-task', data, flag);
  }

  action(id, action, data, flag) {
    const { links, tasksMap } = this._data;
    let link, tempTask, taskId, scales;
    switch (action) {
      case 'delete-link':
        link = links.find((link) => link.id == id);
        this.update({
          links: links.filter((link) => link.id != id),
        });
        this.dispatch(
          'save',
          {
            action: action,
            obj: link,
          },
          flag
        );
        break;
      case 'update-link': {
        const index = links.findIndex((link) => link.id == id);
        links[index] = Object.assign(Object.assign({}, links[index]), data);
        this.update({
          links: links,
        });

        this.dispatch(
          'save',
          {
            action: action,
            obj: link,
          },
          flag
        );
        break;
      }
      case 'toggle-task':
        for (const key in tasksMap) {
          tasksMap[key].$y = 0;
        }
        toggleTask(tasksMap, id, {
          open: !tasksMap[id].open,
        });
        this.update({
          tasksMap: tasksMap,
        });
        break;
      case 'repaint-task':
        this.update({
          tasksMap: tasksMap,
        });
        break;
      case 'reorder-task': {
        let { mode, target } = data;
        if ('after' == mode) {
          const tar = tasksMap[target];
          if (tar.open && tar.data.length) {
            mode = 'before';
            data.mode = mode;
            target = tar.data[0].id;
            data.target = target;
          }
        }
        const obj = (function(tasksMap, id, mode, target) {
          const taskmap = tasksMap[id],
            tasktarget = tasksMap[target];
          if (!taskmap || !tasktarget) return;
          const s = tasksMap[taskmap.parent],
            o = tasksMap[tasktarget.parent],
            u = s.data.indexOf(taskmap);
          s.data.splice(u, 1);
          const c = o.data.indexOf(tasktarget) + ('after' === mode ? 1 : 0);
          return (
            o.data.splice(c, -1, taskmap),
            s === o && u === c
              ? null
              : ((taskmap.parent = o.id),
                taskmap.$level !== tasktarget.$level &&
                  genLevel([taskmap], tasktarget.$level),
                tasksMap)
          );
        })(tasksMap, id, mode, target);
        this.update({
          tasksMap: tasksMap,
        });
        if (obj) {
          this.dispatch(
            'save',
            {
              action: action,
              obj: data,
            },
            flag
          );
        }
        break;
      }
      case 'add-link': {
        let maps = Object.assign(Object.assign({}, data), {
          id: new Date().valueOf(),
        });
        links.push(maps);
        this.update({
          links: links,
        });

        this.dispatch(
          'save',
          {
            action: action,
            obj: link,
          },
          flag
        );
        break;
      }
      case 'update-task': {
        toggleTask(tasksMap, id, data);
        scales = this.updateScales();
        this.update({
          tasksMap: tasksMap,
          scales: scales,
        });
        this.dispatch(
          'save',
          {
            action: action,
            obj: tasksMap[id],
          },
          flag
        );
        break;
      }
      case 'move-task': {
        // const { width, left, top } = data;
        // let task = tasksMap[id];
        // const temp = {};
        // if (width !== undefined) {
        // task.$w = width;
        // }
        // if (left !== undefined) {
        // task.$x = left;
        // }
        // if (top !== undefined) {
        // task.$y = top + 4;
        // temp.tasks = this._data.tasks;
        // }
        // this._data.links = this.calcLinks();
        // temp.links = this._data.links;
        // this.updateStore(temp);
        break;
      }
      case 'update-task-time': {
        const { mode, time } = data;
        tempTask = tasksMap[id];
        if (mode == 'start') {
          tempTask.start_date = dateObj['day'](tempTask.start_date, time);
          tempTask.duration = dateDiffObj['day'](
            tempTask.end_date,
            tempTask.start_date
          );
        }

        if (mode == 'end') {
          tempTask.end_date = dateObj['day'](tempTask.end_date, time);
          tempTask.duration = dateDiffObj['day'](
            tempTask.end_date,
            tempTask.start_date
          );
        }
        if (mode == 'move') {
          tempTask.start_date = dateObj['day'](tempTask.start_date, time);
          tempTask.end_date = dateObj['day'](tempTask.end_date, time);
        }
        toggleTask(tasksMap, id, tempTask);
        scales = this.updateScales();
        this.update({
          tasksMap: tasksMap,
          scales: scales,
        });
        this.dispatch(
          'save',
          {
            action: 'update-task',
            obj: tempTask,
          },
          flag
        );
        break;
      }
      case 'add-task': {
        const task = tasksMap[id];
        const startDate = task.$level
          ? new Date(task.start_date.valueOf())
          : dateObj['day'](this._data.scales.start, 1);
        const endDate = dateObj['day'](startDate, 1);
        tempTask = {
          id: new Date().valueOf(),
          text: '新任务',
          details: '',
          start_date: startDate,
          end_date: endDate,
          progress: 0,
          parent: id,
          $level: task.$level + 1,
          data: null,
          open: false,
        };
        if (!task.data) {
          task.data = [];
        }
        task.data.push(tempTask);
        task.open = true;
        tasksMap[tempTask.id] = tempTask;
        taskId = tempTask.id;
        scales = this.updateScales();
        this.update({
          tasksMap: tasksMap,
          scales: scales,
        });
        this.dispatch(
          'save',
          {
            action: action,
            obj: tempTask,
            get: () => this.getTask(tempTask.id),
            mode: 'last',
          },
          flag
        );

        break;
      }
      case 'delete-task':
        tempTask = tasksMap[id];
        (function(tasksMap, id) {
          const task = tasksMap[id];
          const parent = tasksMap[task.parent];
          parent.data = parent.data.filter((pa) => pa.id !== task.id);
          delete tasksMap[id];
        })(tasksMap, id);
        this.update({
          tasksMap: tasksMap,
          links: links.filter((link) => link.source != id && link.target != id),
        });
        this.dispatch(
          'save',
          {
            action: action,
            obj: tempTask,
          },
          flag
        );
        break;
    }
    return taskId;
  }
}

// 触发任务
function toggleTask(tasksMap, id, data) {
  let task = tasksMap[id];
  const parent = tasksMap[task.parent];
  let i = parent.data.indexOf(task);
  task = Object.assign(Object.assign({}, task), data);
  tasksMap[id] = task;
  parent.data[i] = tasksMap[id];
  return tasksMap;
}

// 生成链接的对象
function genLink(link, source, target, cellHeight) {
  const height = Math.round(cellHeight / 2) - 3;
  if (!(source && target && source.$y && target.$y)) {
    link.$p = '';
    return link;
  }
  let i = false;
  let s = false;
  switch (link.type) {
    case 0:
      s = true;
      break;
    case 1:
      i = true;
      s = true;
      break;
    case 3:
      i = true;
  }
  const o = i ? source.$x : source.$x + source.$w,
    u = source.$y,
    c = s ? target.$x : target.$x + target.$w,
    d = target.$y;
  if (o !== c || u !== d) {
    const e = (function(t, e, a, n, r, i, s) {
        const o = t + 20 * (r ? -1 : 1),
          u = a + 20 * (i ? -1 : 1),
          c = [t, e, o, e, 0, 0, 0, 0, u, n, a, n],
          d = u - o;
        let l = n - e;
        const h = i === r;
        h || (((u <= t && i) || (u > t && !i)) && (l -= s));
        (h && i && o > u) || (h && !i && o < u)
          ? ((c[4] = c[2] + d), (c[5] = c[3]), (c[6] = c[4]), (c[7] = c[5] + l))
          : ((c[4] = c[2]),
            (c[5] = c[3] + l),
            (c[6] = c[4] + d),
            (c[7] = c[5]));
        return c.join(',');
      })(o, u + height, c, d + height, i, s, cellHeight / 2),
      a = ((l = c),
      (h = d + height),
      s
        ? `${l - 5},${h - 3},${l - 5},${h + 3},${l},${h}`
        : `${l + 5},${h + 3},${l + 5},${h - 3},${l},${h}`);
    link.$p = `${e},${a}`;
  }
  var l, h;
  return link;
}

// 生成任务的对象
function genTask(task, index, cellWidth, cellHeight, scales) {
  const { start, end, diff } = scales;
  if (task.duration) {
    if (!task.end_date)
      task.end_date = dateObj['day'](task.start_date, task.duration);
  } else if (task.end_date) {
    task.duration = dateDiffObj['day'](task.end_date, task.start_date);
  } else {
    task.end_date = task.start_date;
  }
  const startTime = task.start_date < start ? start : task.start_date;
  const endTime = task.end_date > end ? end : task.end_date;
  task.$x = diff(startTime, start) * cellWidth;
  task.$y = cellHeight * index + 2;
  task.$w = diff(endTime, startTime) * cellWidth;
  // task.$h = cellHeight - 7;
  task.$h = cellHeight - 4;
  // 里程碑的宽度调整
  // if (task.type == 'milestone') {
  // task.$x = task.$x - task.$h / 2;
  // task.$w = task.$h;
  // }
  return task;
}

// 初始化task 对应Ot(t)
function initTask(tasksMap) {
  const arr = [];
  getTaskData(tasksMap[0].data, arr);
  return arr;
}

// 遍历所有的tasksMap的data
function getTaskData(data, arr) {
  data.forEach((task) => {
    arr.push(task);
    if (task.open === true) {
      getTaskData(task.data, arr);
    }
  });
}

// 计算背景图的范围
function calcScale(startTime, endTime, cellWidth, scaleHeight, scales) {
  const diff =
    dateDiffObj[
      (function(t) {
        const e = new Date();
        return t
          .map((t) => ({
            item: t,
            len: dateObj[t.unit](e, 1),
          }))
          .sort((t, e) => (t.len < e.len ? -1 : 1))[0].item;
      })(scales).unit
    ];
  let width = diff(endTime, startTime) * cellWidth;
  let height = scaleHeight * scales.length;
  return {
    width: width,
    height: height,
    diff: diff,
    start: startTime,
    end: endTime,
    rows: scales.map((scale) => {
      const row = [];
      const addMethod = dateObj[scale.unit];
      let resetD = resetDate(scale.unit, startTime);
      for (; resetD < endTime; ) {
        let n = addMethod(resetD, scale.step);
        if (resetD < startTime) {
          resetD = startTime;
        }
        if (n > endTime) {
          n = endTime;
        }
        const width = diff(n, resetD) * cellWidth;
        let d;
        if ('function' == typeof scale.format) {
          d = scale.format(resetD, n, {
            locale: locale_zh_CN,
          });
        } else {
          d = format_format(resetD, scale.format, {
            firstWeekContainsDate: 4,
            weekStartsOn: 1,
            locale: locale_zh_CN,
          });
        }
        let l = '';
        if (scale.css) {
          l += 'function' == typeof scale.css ? scale.css(resetD) : scale.css;
        }
        row.push({
          width: width,
          value: d,
          css: l,
        });
        resetD = n;
      }
      return {
        cells: row,
        add: addMethod,
        height: scaleHeight,
      };
    }),
  };
}

// 检测参数数量
function checkParams(length, args) {
  if (args.length < length)
    throw new TypeError(
      length +
        ' argument' +
        (length > 1 ? 's' : '') +
        ' required, but only ' +
        args.length +
        ' present'
    );
}

// 初始化日期
function resetDate(type, date) {
  let i;
  switch (type) {
    case 'month':
      return new Date(date.getFullYear(), date.getMonth(), 1);
    case 'year':
      return new Date(date.getFullYear(), 0, 1);
    case 'week':
      return (function(t, e) {
        checkParams(1, arguments);
        var i = e || {},
          s = i.locale,
          o = s && s.options && s.options.weekStartsOn,
          u = null == o ? 0 : toNum(o),
          c = null == i.weekStartsOn ? u : toNum(i.weekStartsOn);
        if (!(c >= 0 && c <= 6))
          throw new RangeError(
            'weekStartsOn must be between 0 and 6 inclusively'
          );
        var d = toDate(t),
          l = d.getDay(),
          h = (l < c ? 7 : 0) + l - c;
        return d.setDate(d.getDate() - h), d.setHours(0, 0, 0, 0), d;
      })(date, {
        weekStartsOn: 1,
      });
    case 'day':
    case 'hour':
      return (
        (i = new Date(date.getFullYear(), date.getMonth(), date.getDate())),
        i.setHours(0, 0, 0, 0),
        i
      );
    default:
      return new Date(date);
  }
}

function autoScale(tasksMap, func) {
  for (const task in tasksMap) {
    func(tasksMap[task]);
  }
}

function getTasksMap(tasks) {
  const temp = {
    id: 0,
    $level: 0,
    data: [],
  };
  const a = {
    0: temp,
  };
  tasks.forEach((task) => {
    a[task.id] = task;
    if ('string' == typeof task.start_date) {
      task.start_date = new Date(task.start_date);
    }
    if ('string' == typeof task.end_date) {
      task.end_date = new Date(task.end_date);
    }
    if (task.duration) {
      task.duration = 1 * task.duration;
    }
    task.parent = task.parent || 0;
    task.open = task.open || false;
    task.data = null;
  });
  tasks.forEach((task) => {
    const parent = a[task.parent];
    if (parent) {
      if (!parent.data) {
        parent.data = [];
      }
    }
    parent.data.push(task);
  });
  genLevel(temp, 1);
  return a;
}
function genLevel(data, level) {
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    d.$level = level;
    if (d.data) {
      genLevel(d.data, level + 1);
    }
  }
}

// 本地状态管理器
class LocalState {
  constructor(wrapper) {
    // 增加一层代理对象
    this._state = {
      scrollTop: wrapper(0, 'scrollTop'),
      scrollLeft: wrapper(0, 'scrollLeft'),
      dataStart: wrapper(0, 'dataStart'),
      dataEnd: wrapper(0, 'dataEnd'),
      from: wrapper(0, 'from'),
      details: wrapper(null, 'details'),
      selected: wrapper(null, 'selected'),
    };
    this._state.selected.subscribe((select) => {
      this._selected = select;
    });
    this._state.details.subscribe((detail) => (this._details = detail));
  }

  getState() {
    return this._state;
  }

  actions(store, dispatch, nextTick) {
    const {
      details,
      selected,
      scrollTop,
      scrollLeft,
      dataStart,
      dataEnd,
      from,
    } = this._state;
    const getTaskDetail = (id) => {
      details.set(Object.assign({}, store.getTask(id)));
    };

    return (payload) => {
      const { id, action, obj } = payload;
      let nId = null;
      // 判断操作类型
      switch (action) {
        case 'show-details':
          getTaskDetail(id);
          break;
        case 'hide-details':
          details.set(null);
          selected.set(null);
          break;
        case 'select-task':
          // 这里需要根据id获取
          selected.set(store.getTask(id));
          this._details && this._details.id != id && getTaskDetail(id);
          break;
        case 'toggle-task':
          store.action(id, action, obj);
          selected.set(store.getTask(id));
          break;
        case 'update-task-time':
          store.action(id, action, obj);
          this._details && this._details.id == id && getTaskDetail(id);
          break;
        case 'add-task':
          nId = store.action(id, action, obj);
          nextTick().then(() => {
            selected.set(store.getTask(nId));
            getTaskDetail(nId);
          });
          break;
        case 'delete-task':
          store.action(id, action, obj);
          this._selected.id == id && selected.set(null);
          break;
        case 'scroll-chart': {
          const { left, top } = payload;
          if (!isNaN(left)) {
            scrollLeft.set(left);
          }
          if (!isNaN(top)) {
            scrollTop.set(top);
          }
          break;
        }
        case 'data-request':
          dataStart.set(payload.start);
          dataEnd.set(payload.end);
          from.set(payload.from);
          break;
        default:
          store.action(id, action, obj);
      }
      dispatch(
        'action',
        Object.assign(Object.assign({}, payload), {
          nId,
        })
      );
    };
  }
}

// 计算两个日期的间隔日期
const diffDay = (end, start) => {
  let endTime =
    new Date(end).getTime() / 1000 - parseInt(new Date(start).getTime() / 1000);
  return parseInt(endTime / 60 / 60 / 24);
};

// 根据间隔日期计算结束日期
const addDay = (start, duration) => {
  let d = duration * 60 * 60 * 24;
  return new Date((new Date(start).getTime() / 1000 + d) * 1000);
};

// 计算任务的期间
function getDuration(task) {
  return diffDay(task.end_date, task.start_date);
}

// 定位父类包含data-id属性的父级元素
const locateParent = (event) => {
  let e = !event.tagName && event.target ? event.target : event;
  for (; e; ) {
    if (e.getAttribute) {
      if (e.getAttribute('data-id')) {
        return e;
      }
    }
    e = e.parentNode;
  }
  return null;
};

// 获取元素的data-id属性值
const locateID = (event) => {
  const e = locateParent(event);
  return e ? e.getAttribute('data-id') : null;
};

// 放置链接依赖的工具函数
const placeLink = (box, start, end) => {
  if (start && end) {
    const n = end.x - start.x,
      r = end.y - start.y,
      i = (n > 0 ? start.x : end.x) - box.left,
      s = (r > 0 ? start.y : end.y) - box.top,
      o = `${n > 0 ? 0 : -n},${r > 0 ? 0 : -r},${n > 0 ? n : 0},${
        r > 0 ? r : 0
      }`;
    return {
      width: Math.abs(n),
      height: Math.abs(r),
      left: i,
      top: s,
      p: o,
    };
  }
  return null;
};

// 根据列表的数据，调用相应的处理模版
const normalizeColumns = (columns) => {
  return columns.map((column) => {
    let template = column.template;
    switch (column.name) {
      case 'duration':
        template = getDuration;
        break;
      case 'fixduration':
        template = (task) => task.fixDuration;
        break;
      case 'add-task':
        column.action = column.name;
        template = () => 'add';
        break;
      case 'start':
        template = (column) => format_format(column.start_date, 'yyyy-MM-dd');
        break;
      case 'end':
        template = (column) => format_format(column.end_date, 'yyyy-MM-dd');
        break;
      default:
        template = (task) => task.text;
    }
    return {
      ...column,
      width:
        'number' == typeof column.width
          ? column.width + 'px'
          : column.width || '120px',
      align: column.align || 'left',
      template: template || null,
    };
  });
};

// 生成背景图片
function grid(width, height, colors, borders) {
  const canvas = document.createElement('canvas');
  let context = getContext(canvas, width, height, 1, colors);
  drawCanvas(context, borders, 0, width, 0, height);
  return canvas.toDataURL();
}

function getContext(canvas, width, height, scale, colors) {
  canvas.setAttribute('width', (width * scale).toString());
  canvas.setAttribute('height', (height * scale).toString());
  const context = canvas.getContext('2d');
  context.translate(-0.5, -0.5);
  context.strokeStyle = colors;
  return context;
}

function drawCanvas(context, borders, x, width, y, height) {
  context.beginPath();
  context.moveTo(width, y);
  context.lineTo(width, height);
  if (borders === 'full') {
    context.lineTo(x, height);
  }
  context.stroke();
}

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/grid/Body.vue?vue&type=script&lang=js



/* harmony default export */ var Bodyvue_type_script_lang_js = ({
  props: [
    "tasks",
    "columns",
    "cellHeight",
    "scrollTop",
    "scrollDelta",
    "selected",
  ],

  data() {
    return {
      delta: 20,
      touchY: null,
      scroll: true,
    };
  },

  mounted() {
    // 不让重新排序
    /*
    reorder(this.$refs.node, {
      start: (e) => this.startReorder(e),
      move: (e) => this.moveReorder(e),
      end: (e) => this.endReorder(e),
      touchStart: () => this.endScroll(),
    });
    */
  },

  methods: {
    click(e) {
      const id = locateID(e);
      if (!id) return;

      const action = e.target.dataset.action;
      if (action) {
        this.$emit("action", { id, action });
        e.preventDefault();
      } else {
        this.$emit("action", { action: "select-task", id });
      }
    },

    dblclick(e) {
      const id = locateID(e);
      if (id) this.$emit("action", { action: "show-details", id });
    },

    wheel(e) {
      const step = e.deltaMode ? e.deltaY * 18 : e.deltaY;
      const top = Math.max(0, this.scrollTop + step);
      this.$emit("action", { action: "scroll-chart", top });
    },

    touchStart(e) {
      this.scroll = true;
      this.touchY = e.touches[0].clientY + this.scrollTop;
    },

    touchMove(e) {
      if (this.scroll) {
        const delta = this.touchY - e.touches[0].clientY;
        this.$emit("action", { action: "scroll-chart", top: delta });
      }
    },

    endScroll() {
      this.scroll = false;
    },

    cellStyle(column) {
      const align = `text-align:${column.align}`;
      const width =
        column.width === "100%" ? `flex:1` : `width:${column.width}`;
      return `${width};${align}`;
    },

    contentStyle(task) {
      return {
        paddingLeft: (task.$level - 1) * this.delta + "px",
      };
    },

    getIcon(task) {
      if (!task.data) return "";
      return task.open ? "icon-close" : "icon-open";
    },

    startReorder({ id }) {
      id *= 1;
      const task = this.tasks.find((a) => a.id === id);
      if (!task) return;

      if (task.open) this.$emit("action", { id, action: "toggle-task" });

      this.$emit("action", { action: "hide-details" });
    },

    moveReorder({ id, top }) {
      this.$emit("action", {
        action: "move-task",
        id,
        obj: { top: top + this.scrollDelta },
      });
    },

    endReorder(result) {
      let id = result.id * 1;
      const { before, after } = result;
      const target = (before || after) * 1;

      if (!target) {
        this.$emit("action", { id, action: "repaint-task" });
        return;
      }

      const mode = before ? "before" : "after";

      this.$emit("action", {
        id,
        action: "reorder-task",
        obj: { id, mode, target },
      });
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Body.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Body.vue





const Body_exports_ = /*#__PURE__*/exportHelper_default()(Bodyvue_type_script_lang_js, [['render',Bodyvue_type_template_id_6f74135c_render]])

/* harmony default export */ var Body = (Body_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/grid/Grid.vue?vue&type=script&lang=js




/* harmony default export */ var Gridvue_type_script_lang_js = ({
  components: {
    GanttHeader: Header,
    GanttBody: Body,
  },

  data: () => ({
    showFull: false,
  }),

  props: [
    "compactMode",
    "width",
    "tasks",
    "columns",
    "scales",
    "cellHeight",
    "scrollTop",
    "scrollDelta",
    "selected",
  ],

  methods: {
    action(ev) {
      const { action } = ev;

      switch (action) {
        case "toggle-grid":
          this.showFull = !this.showFull;
          break;

        default:
          this.$emit("action", ev);
          break;
      }
    },
  },

  computed: {
    cols() {
      const { compactMode, columns } = this;
      // compactMode = true
      return compactMode
        ? [columns[columns.length - 1], ...columns.slice(0, columns.length - 1)]
        : columns;
    },

    basis() {
      return this.showFull ? "100%" : `${this.width}px`;
    },
  },

  watch: {
    compactMode() {
      if (!this.compactMode) {
        this.showFull = false;
      }
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Grid.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/grid/Grid.vue





const Grid_exports_ = /*#__PURE__*/exportHelper_default()(Gridvue_type_script_lang_js, [['render',Gridvue_type_template_id_e4171d2c_render]])

/* harmony default export */ var Grid = (Grid_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/Chart.vue?vue&type=template&id=bde8a176


const Chartvue_type_template_id_bde8a176_hoisted_1 = { class: "chart-content" }

function Chartvue_type_template_id_bde8a176_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_CellGrid = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CellGrid")
  const _component_Links = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Links")
  const _component_Bars = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Bars")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "chart chart-com",
    ref: "chart",
    onScroll: _cache[0] || (_cache[0] = (...args) => ($options.scroll && $options.scroll(...args)))
  }, [
    ($props.markers.length)
      ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
          key: 0,
          class: "markers",
          style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.markersStyle)
        }, [
          (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.markers, (marker, index) => {
            return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
              key: index,
              class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['marker', marker.css || 'default']),
              style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ left: marker.left + 'px' })
            }, [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Chartvue_type_template_id_bde8a176_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(marker.text), 1)
            ], 6))
          }), 128))
        ], 4))
      : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: "area",
      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.areaStyle)
    }, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CellGrid, {
        width: $props.cellWidth,
        height: $props.cellHeight,
        borders: $props.borders
      }, null, 8, ["width", "height", "borders"]),
      ($props.selected)
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
            key: 0,
            class: "selection",
            style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.selectStyle)
          }, null, 4))
        : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Links, {
        links: $props.links,
        width: $props.fullWidth,
        height: $props.fullHeight
      }, null, 8, ["links", "width", "height"]),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Bars, {
        tasks: $props.tasks,
        templates: $props.templates,
        cellWidth: $props.cellWidth,
        drag: $props.drag,
        newLink: $props.newLink,
        onAction: $options.action
      }, null, 8, ["tasks", "templates", "cellWidth", "drag", "newLink", "onAction"])
    ], 4)
  ], 544))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Chart.vue?vue&type=template&id=bde8a176

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/CellGrid.vue?vue&type=template&id=2b816194


function CellGridvue_type_template_id_2b816194_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.cellStyle)
  }, null, 4))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/CellGrid.vue?vue&type=template&id=2b816194

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/CellGrid.vue?vue&type=script&lang=js

// TODO 生成网格的背景图片，需要重写
// import { grid } from "@dhtmlx/trial-lib-gantt";
// import { grid } from "../../utils/es6";


/* harmony default export */ var CellGridvue_type_script_lang_js = ({
  props: ["width", "height", "borders"],

  computed: {
    cellStyle() {
      const img = grid(this.width, this.height, "#ebebeb", this.borders);
      return {
        width: "100%",
        height: "100%",
        backgroundImage: `url(${img})`,
      };
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/CellGrid.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/CellGrid.vue





const CellGrid_exports_ = /*#__PURE__*/exportHelper_default()(CellGridvue_type_script_lang_js, [['render',CellGridvue_type_template_id_2b816194_render]])

/* harmony default export */ var CellGrid = (CellGrid_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/Links.vue?vue&type=template&id=0d1221ce


const Linksvue_type_template_id_0d1221ce_hoisted_1 = ["width", "height"]
const Linksvue_type_template_id_0d1221ce_hoisted_2 = ["points"]

function Linksvue_type_template_id_0d1221ce_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
    class: "links links-com",
    width: $props.width,
    height: $props.height
  }, [
    (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.links, (link) => {
      return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("polyline", {
        class: "line",
        key: link.id,
        points: link.$p
      }, null, 8, Linksvue_type_template_id_0d1221ce_hoisted_2))
    }), 128))
  ], 8, Linksvue_type_template_id_0d1221ce_hoisted_1))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Links.vue?vue&type=template&id=0d1221ce

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/Links.vue?vue&type=script&lang=js

/* harmony default export */ var Linksvue_type_script_lang_js = ({
  props: ["links", "width", "height"],
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Links.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Links.vue





const Links_exports_ = /*#__PURE__*/exportHelper_default()(Linksvue_type_script_lang_js, [['render',Linksvue_type_template_id_0d1221ce_render]])

/* harmony default export */ var Links = (Links_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/Bars.vue?vue&type=template&id=b00bab9e


const Barsvue_type_template_id_b00bab9e_hoisted_1 = ["data-id", "data-type", "data-tooltip-id"]
const Barsvue_type_template_id_b00bab9e_hoisted_2 = {
  key: 0,
  class: "progress-wrapper"
}
const Barsvue_type_template_id_b00bab9e_hoisted_3 = {
  key: 1,
  class: "textLeft"
}
const Barsvue_type_template_id_b00bab9e_hoisted_4 = {
  key: 2,
  class: "textRight"
}
const Barsvue_type_template_id_b00bab9e_hoisted_5 = ["title"]
const Barsvue_type_template_id_b00bab9e_hoisted_6 = {
  key: 0,
  class: "progress-wrapper"
}
const Barsvue_type_template_id_b00bab9e_hoisted_7 = {
  key: 1,
  class: "textLeft"
}
const Barsvue_type_template_id_b00bab9e_hoisted_8 = {
  key: 2,
  class: "textRight"
}
const Barsvue_type_template_id_b00bab9e_hoisted_9 = ["title"]
const Barsvue_type_template_id_b00bab9e_hoisted_10 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "bars-content" }, null, -1)

function Barsvue_type_template_id_b00bab9e_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_NewLink = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NewLink")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "bars bars-com",
    ref: "layer",
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.lineHeight),
    onContextmenu: _cache[0] || (_cache[0] = (...args) => ($options.contextmenu && $options.contextmenu(...args))),
    onClick: _cache[1] || (_cache[1] = (...args) => ($options.click && $options.click(...args))),
    onDblclick: _cache[2] || (_cache[2] = (...args) => ($options.dblclick && $options.dblclick(...args))),
    onDragstart: _cache[3] || (_cache[3] = () => false)
  }, [
    (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.tasks, (task) => {
      return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
        key: task.id,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])([
        'bar',
        task.type || 'task',
        { touch: _ctx.touched && _ctx.taskMove && task.id == _ctx.taskMove.id },
      ]),
        style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.taskStyle(task)),
        "data-id": task.id,
        "data-type": task.type,
        "data-tooltip-id": task.id
      }, [
        (task.type !== 'milestone' && task.type !== 'delay')
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 0 }, [
              (task.progress)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Barsvue_type_template_id_b00bab9e_hoisted_2, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
                      class: "progress-percent",
                      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ width: task.progress + '%' })
                    }, null, 4)
                  ]))
                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
              (task.textLeft)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Barsvue_type_template_id_b00bab9e_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(task.textLeft), 1))
                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
              (task.textRight)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Barsvue_type_template_id_b00bab9e_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(task.textRight), 1))
                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
              ($options.template)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])($props.templates.taskText), {
                    key: 3,
                    data: task
                  }, null, 8, ["data"]))
                : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
                    key: 4,
                    class: "text",
                    title: task.text
                  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(task.text), 9, Barsvue_type_template_id_b00bab9e_hoisted_5))
            ], 64))
          : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 1 }, [
              (task.progress)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Barsvue_type_template_id_b00bab9e_hoisted_6, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
                      class: "progress-percent",
                      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ width: task.progress + '%' })
                    }, null, 4)
                  ]))
                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
              (task.textLeft)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Barsvue_type_template_id_b00bab9e_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(task.textLeft), 1))
                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
              (task.textRight)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Barsvue_type_template_id_b00bab9e_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(task.textRight), 1))
                : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
              ($options.template)
                ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])($props.templates.taskText), {
                    key: 3,
                    data: task
                  }, null, 8, ["data"]))
                : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
                    key: 4,
                    class: "text",
                    title: task.text
                  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(task.text), 9, Barsvue_type_template_id_b00bab9e_hoisted_9)),
              Barsvue_type_template_id_b00bab9e_hoisted_10
            ], 64))
      ], 14, Barsvue_type_template_id_b00bab9e_hoisted_1))
    }), 128)),
    (_ctx.start && _ctx.end && $props.newLink)
      ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_NewLink, {
          key: 0,
          layer: _ctx.$refs.layer,
          start: _ctx.start,
          end: _ctx.end
        }, null, 8, ["layer", "start", "end"]))
      : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
  ], 36))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Bars.vue?vue&type=template&id=b00bab9e

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/NewLink.vue?vue&type=template&id=73d5b0f7


const NewLinkvue_type_template_id_73d5b0f7_hoisted_1 = ["width", "height"]
const NewLinkvue_type_template_id_73d5b0f7_hoisted_2 = ["points"]

function NewLinkvue_type_template_id_73d5b0f7_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
    class: "new newlink-com",
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])(`top:${$options.link.top}px;left:${$options.link.left}px`),
    width: $options.link.width,
    height: $options.link.height
  }, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("polyline", {
      class: "line",
      points: $options.link.p
    }, null, 8, NewLinkvue_type_template_id_73d5b0f7_hoisted_2)
  ], 12, NewLinkvue_type_template_id_73d5b0f7_hoisted_1))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/NewLink.vue?vue&type=template&id=73d5b0f7

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/NewLink.vue?vue&type=script&lang=js

// import { placeLink } from "@dhtmlx/trial-lib-gantt";


/* harmony default export */ var NewLinkvue_type_script_lang_js = ({
  props: ["layer", "start", "end"],

  computed: {
    link() {
      const box = this.layer.getBoundingClientRect();
      const link = placeLink(box, this.start, this.end);
      return link;
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/NewLink.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/NewLink.vue





const NewLink_exports_ = /*#__PURE__*/exportHelper_default()(NewLinkvue_type_script_lang_js, [['render',NewLinkvue_type_template_id_73d5b0f7_render]])

/* harmony default export */ var NewLink = (NewLink_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/Bars.vue?vue&type=script&lang=js

// 使用自己写的lib地带dhtml中使用的
// import { locate, locateID} from "@dhtmlx/trial-lib-gantt";



/* harmony default export */ var Barsvue_type_script_lang_js = ({
  components: {
    NewLink: NewLink,
  },

  props: ["tasks", "drag", "newLink", "cellWidth", "templates"],

  data: () => ({
    taskMove: null,
    layer: null,
    start: null,
    end: null,
    ignoreNextClick: false,
    touched: null,
    touchTimer: null,
  }),

  methods: {
    mousedown(e) {
      const node = locateParent(e);
      if (!node) return;

      this.down(node, e.target, e);
    },

    mousemove(e) {
      this.move(e, e);
    },

    mouseup(e) {
      this.up(e);
    },

    touchstart(e) {
      const node = locateParent(e);
      if (node) {
        const target = e.target;
        this.touchTimer = setTimeout(() => {
          this.touched = true;
          this.down(node, target, e.touches[0]);
        }, 300);
      }
    },

    touchmove(e) {
      if (this.touched) {
        e.preventDefault();
        this.move(e, e.touches[0]);
      } else if (this.touchTimer) {
        clearTimeout(this.touchTimer);
        this.touchTimer = null;
      }
    },

    touchend(e) {
      this.touched = null;
      if (this.touchTimer) {
        clearTimeout(this.touchTimer);
        this.touchTimer = null;
      }

      this.up(e.changedTouches[0]);
    },

    contextmenu(e) {
      if (!this.touched || !this.touchTimer) {
        e.preventDefault();
        return false;
      }
    },

    down(node, target, point) {
      const { clientX, clientY } = point;
      const id = node.dataset.id;
      const css = target.classList;

      if (css.contains("link")) {
        this.start = {
          id,
          start: css.contains("left"),
          x: clientX,
          y: clientY,
        };
        this.startDrag();
      } else {
        let mode = this.getMoveMode(node, point) || "move";

        this.taskMove = {
          id,
          mode,
          node,
          x: clientX,
          dx: 0,
          l: parseInt(node.style.left),
          w: parseInt(node.style.width),
        };
        this.startDrag();
      }
    },

    up(point) {
      if (this.start) {
        const { clientX, clientY } = point;

        const source = this.start.id;
        const fromStart = this.start.start;
        this.start = this.end = null;

        const targetNode = document.elementFromPoint(clientX, clientY);
        const node = locateParent(targetNode);
        if (!node) return;

        const css = node.classList;
        const target = node.dataset.id;
        if (!target || source == target) return;

        let toStart = true;
        if (css.contains("link")) {
          if (css.contains("right")) {
            toStart = false;
          }
        } else {
          const rect = node.getBoundingClientRect();
          const x = clientX - rect.left;
          const w = rect.width;
          toStart = x < w / 2;
        }

        const type = (fromStart ? 1 : 0) + (toStart ? 0 : 2);
        if (this.newLink) {
          this.$emit("action", {
            action: "add-link",
            obj: { source, target, type },
          });
        }
        this.endDrag();
      } else if (this.taskMove) {
        const { id, mode, dx, node, l, w, start } = this.taskMove;
        this.taskMove = null;

        if (!start) return;

        const time = Math.round(dx / this.cellWidth);
        // restore node position
        if (!time) {
          node.style.left = `${l}px`;
          node.style.width = `${w}px`;
        }
        this.$emit("action", {
          action: "update-task-time",
          id,
          obj: { mode, time },
        });
        this.ignoreNextClick = true;
        this.endDrag();
      }
    },

    move(e, point) {
      const { clientX, clientY } = point;

      if (this.start) {
        this.end = { x: clientX, y: clientY };
      } else if (this.taskMove && this.drag) {
        const { node, mode, l, w, x, id } = this.taskMove;
        const dx = (this.taskMove.dx = clientX - x);
        if (!this.start && Math.abs(dx) < 20) return;

        if (mode === "start") {
          node.style.left = `${l + dx}px`;
          node.style.width = `${w - dx}px`;
        } else if (mode === "end") {
          node.style.width = `${w + dx}px`;
        } else if (mode === "move") {
          node.style.left = `${l + dx}px`;
        }

        this.taskMove.start = true;

        this.$emit("action", {
          action: "move-task",
          id,
          obj: {
            width: parseInt(node.style.width),
            left: parseInt(node.style.left),
          },
        });
      } else {
        const mnode = locateParent(e);
        if (mnode) {
          const mode = this.getMoveMode(mnode, point);
          mnode.style.cursor = mode ? "col-resize" : "pointer";
        }
      }
    },

    click(e) {
      if (this.ignoreNextClick) {
        this.ignoreNextClick = true;
        return;
      }

      const id = locateID(e.target);

      if (id) {
        this.$emit("action", { action: "select-task", id });
      }
    },

    dblclick(e) {
      const id = locateID(e.target);

      if (id) {
        this.$emit("action", { action: "show-details", id });
      }
    },

    getMoveMode(node, e) {
      if (this.getTask(node.dataset.id).type === "milestone") return "";

      const rect = node.getBoundingClientRect();
      const p = (e.clientX - rect.left) / rect.width;
      let delta = 0.2 / (rect.width > 200 ? rect.width / 200 : 1);

      if (p < delta) return "start";
      if (p > 1 - delta) return "end";
      return "";
    },

    getTask(id) {
      return this.tasks.find((a) => a.id == id);
    },

    taskStyle(task) {
      return `left:${task.$x}px;top:${task.$y}px;width:${task.$w}px;height:${task.$h}px`;
    },

    startDrag() {
      document.body.style.userSelect = "none";
    },

    endDrag() {
      document.body.style.userSelect = "";
    },
  },

  computed: {
    addLink() {
      const data = !!this.$refs.layer && !!this.start && !!this.end;
      return data;
    },

    lineHeight() {
      return `line-height: ${this.tasks.length ? this.tasks[0].$h : 0}px`;
    },

    template() {
      return this.templates && this.templates.taskText;
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Bars.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Bars.vue





const Bars_exports_ = /*#__PURE__*/exportHelper_default()(Barsvue_type_script_lang_js, [['render',Barsvue_type_template_id_b00bab9e_render]])

/* harmony default export */ var Bars = (Bars_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/chart/Chart.vue?vue&type=script&lang=js





/* harmony default export */ var Chartvue_type_script_lang_js = ({
  components: {
    CellGrid: CellGrid,
    Links: Links,
    Bars: Bars,
  },

  props: [
    "drag",
    "newLink",
    "markers",
    "tasks",
    "links",
    "scrollTop",
    "scrollLeft",
    "cellWidth",
    "cellHeight",
    "fullWidth",
    "fullHeight",
    "selected",
    "templates",
    "borders",
  ],

  data: () => ({
    chart: {},
  }),

  methods: {
    action(data) {
      this.$emit("action", data);
    },

    scroll() {
      this.$emit("action", {
        action: "scroll-chart",
        top: this.chart.scrollTop,
        left: this.chart.scrollLeft,
      });
      this.dataRequest();
    },

    dataRequest() {
      const clientHeight = this.chart.clientHeight || 0;
      const num = Math.ceil(clientHeight / this.cellHeight) + 1;
      const pos = Math.floor(this.chart.scrollTop / this.cellHeight);
      const start = Math.max(0, pos);
      const end = pos + num;
      const from = start * this.cellHeight;
      this.$emit("action", { action: "data-request", start, end, from });
    },

    scrollToTask(task) {
      if (task) {
        const { clientWidth, clientHeight } = this.chart;

        let left = this.scrollLeft;
        let top = this.scrollTop;

        if (task.$x <= left) {
          left = task.$x - this.cellWidth;
        } else if (
          task.$x + task.$w >= clientWidth + left &&
          task.$w < clientWidth
        ) {
          left = task.$x + task.$w - clientWidth + this.cellWidth;
        } else if (task.$w > clientWidth) {
          left = task.$x - this.cellWidth;
        }

        if (task.$y < top) {
          top = task.$y - this.cellHeight;
        } else if (task.$y + task.$h >= clientHeight + top) {
          top = task.$y - clientHeight + this.cellHeight;
        }

        this.$emit("action", {
          action: "scroll-chart",
          top,
          left,
        });
      }
    },
  },

  mounted() {
    window.addEventListener("resize", this.dataRequest);
    this.chart = this.$refs.chart;
    this.dataRequest();
  },

  // 由于vue2和vue3的响应式的差别，vue3使用proxy，vue2使用defineProperty，所以vue2得在watch中监听props的变化
  updated() {
    this.chart.scrollTop = this.scrollTop;
    this.chart.scrollLeft = this.scrollLeft;

    if (this.scrollTop !== this.chart.scrollTop) {
      this.$emit("action", {
        action: "scroll-chart",
        top: this.chart.scrollTop,
      });
    }
  },

  unmounted() {
    window.removeEventListener("resize", this.dataRequest);
  },

  computed: {
    areaStyle() {
      return {
        width: `${this.fullWidth}px`,
        height: `${this.fullHeight}px`,
      };
    },

    markersHeight() {
      return this.fullHeight > this.chart.clientHeight
        ? this.chart.clientHeight
        : this.fullHeight;
    },

    markersStyle() {
      return {
        height: `${this.markersHeight}px`,
        left: `${-this.scrollLeft}px`,
      };
    },

    selectStyle() {
      return {
        height: this.cellHeight - 1 + "px",
        top: this.selected.$y - 3 + "px",
      };
    },
  },

  watch: {
    scrollTop() {
      this.chart.scrollTop = this.scrollTop;
      this.chart.scrollLeft = this.scrollLeft;

      if (this.scrollTop !== this.chart.scrollTop) {
        this.$emit("action", {
          action: "scroll-chart",
          top: this.chart.scrollTop,
        });
      }
    },
    selected() {
      if (this.selected) {
        this.scrollToTask(this.selected);
      }
    },

    cellHeight() {
      this.scroll();
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Chart.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/chart/Chart.vue





const Chart_exports_ = /*#__PURE__*/exportHelper_default()(Chartvue_type_script_lang_js, [['render',Chartvue_type_template_id_bde8a176_render]])

/* harmony default export */ var Chart = (Chart_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/sidebar/Sidebar.vue?vue&type=template&id=e711f5ba


const Sidebarvue_type_template_id_e711f5ba_hoisted_1 = { class: "header" }
const Sidebarvue_type_template_id_e711f5ba_hoisted_2 = { class: "buttons" }
const Sidebarvue_type_template_id_e711f5ba_hoisted_3 = { class: "body" }

function Sidebarvue_type_template_id_e711f5ba_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_GanttButton = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("GanttButton")
  const _component_GanttText = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("GanttText")
  const _component_GanttTextarea = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("GanttTextarea")
  const _component_GanttSelect = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("GanttSelect")
  const _component_Datepicker = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Datepicker")
  const _component_Counter = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Counter")
  const _component_Slider = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Slider")
  const _component_Links = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Links")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['sidebar-com', 'sidebar', { compact: $props.compactMode }])
  }, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Sidebarvue_type_template_id_e711f5ba_hoisted_1, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
        class: "icon-close",
        onClick: _cache[0] || (_cache[0] = (...args) => ($options.hide && $options.hide(...args)))
      }),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Sidebarvue_type_template_id_e711f5ba_hoisted_2, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_GanttButton, { onClick: $options.hide }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($setup.t("gantt", "Save")), 1)
          ]),
          _: 1
        }, 8, ["onClick"]),
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_GanttButton, {
          appearance: "danger",
          onClick: $options.remove
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($setup.t("gantt", "Delete")), 1)
          ]),
          _: 1
        }, 8, ["onClick"]), [
          [external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], false]
        ])
      ])
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Sidebarvue_type_template_id_e711f5ba_hoisted_3, [
      ($options.template)
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])($props.templates.sidebarForm), {
            key: 0,
            task: $props.task,
            linksData: $options.linksData,
            onAction: $options.action
          }, null, 8, ["task", "linksData", "onAction"]))
        : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 1 }, [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_GanttText, {
              label: $setup.t('gantt', 'Name'),
              value: $props.task.text,
              autofocus: true,
              maxlength: 60,
              onChange: _cache[1] || (_cache[1] = (v) => $options.update('text', v))
            }, null, 8, ["label", "value"]),
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_GanttTextarea, {
              label: $setup.t('gantt', 'Type'),
              value: $props.task.details,
              onChange: _cache[2] || (_cache[2] = (v) => $options.update('details', v))
            }, null, 8, ["label", "value"]),
            ($props.taskTypes.length > 1)
              ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_GanttSelect, {
                  key: 0,
                  label: $setup.t('gantt', 'Type'),
                  value: $props.task.type,
                  options: $props.taskTypes,
                  onChange: _cache[3] || (_cache[3] = (v) => $options.update('type', v))
                }, null, 8, ["label", "value", "options"]))
              : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
            false
              ? (undefined)
              : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
            (!$options.milestone && false)
              ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 2 }, [
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Datepicker, {
                    label: $setup.t('gantt', 'End Date'),
                    value: $props.task.end_date,
                    readonly: true,
                    onChange: _cache[5] || (_cache[5] = (v) => $options.update('end_date', v))
                  }, null, 8, ["label", "value"]),
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Counter, {
                    label: $setup.t('gantt', 'Duration'),
                    value: $props.task.duration,
                    onChange: _cache[6] || (_cache[6] = (v) => $options.update('duration', v))
                  }, null, 8, ["label", "value"]),
                  Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Slider, {
                    label: `${$setup.t('gantt', 'Progress')}: ${$props.task.progress}%`,
                    value: $props.task.progress,
                    onChange: _cache[7] || (_cache[7] = (v) => $options.update('progress', v))
                  }, null, 8, ["label", "value"])
                ], 64))
              : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Links, {
              linksData: $options.linksData,
              onAction: $options.action
            }, null, 8, ["linksData", "onAction"])
          ], 64))
    ])
  ], 2))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/sidebar/Sidebar.vue?vue&type=template&id=e711f5ba

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Button.vue?vue&type=template&id=67cf10c8


function Buttonvue_type_template_id_67cf10c8_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['btn-com','btn', $props.appearance]),
    onClick: _cache[0] || (_cache[0] = $event => (_ctx.$emit('click')))
  }, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")
  ], 2))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Button.vue?vue&type=template&id=67cf10c8

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Button.vue?vue&type=script&lang=js

	/* harmony default export */ var Buttonvue_type_script_lang_js = ({
		props: {
			appearance: { type: String, default: "primary" },
		},
		emits: ["click"],
	});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Button.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Button.vue





const Button_exports_ = /*#__PURE__*/exportHelper_default()(Buttonvue_type_script_lang_js, [['render',Buttonvue_type_template_id_67cf10c8_render]])

/* harmony default export */ var Button = (Button_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Text.vue?vue&type=template&id=a6c8cf28


const Textvue_type_template_id_a6c8cf28_hoisted_1 = { class: "text text-com" }
const Textvue_type_template_id_a6c8cf28_hoisted_2 = { class: "label" }
const Textvue_type_template_id_a6c8cf28_hoisted_3 = ["value", "placeholder", "readonly", "disabled", "maxlength"]

function Textvue_type_template_id_a6c8cf28_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Textvue_type_template_id_a6c8cf28_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", Textvue_type_template_id_a6c8cf28_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.label), 1),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      ref: "node",
      type: "text",
      class: "input",
      value: $props.value,
      placeholder: $props.placeholder,
      readonly: $props.readonly,
      disabled: $props.disabled,
      onInput: _cache[0] || (_cache[0] = (...args) => ($options.input && $options.input(...args))),
      maxlength: $props.maxlength
    }, null, 40, Textvue_type_template_id_a6c8cf28_hoisted_3)
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Text.vue?vue&type=template&id=a6c8cf28

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Text.vue?vue&type=script&lang=js

/* harmony default export */ var Textvue_type_script_lang_js = ({
  props: {
    label: { type: String, default: "" },
    value: { type: String, default: "" },
    placeholder: { type: String, default: "" },
    readonly: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    autofocus: { type: Boolean, default: false },
    maxlength: { type: Number, default: 250 },
  },
  emits: ["change"],

  data: () => ({
    node: null,
  }),

  methods: {
    input(e) {
      this.$emit("change", e.target.value);
    },
  },

  mounted() {
    if (this.autofocus) {
      this.$refs.node.focus();
    }
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Text.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Text.vue





const Text_exports_ = /*#__PURE__*/exportHelper_default()(Textvue_type_script_lang_js, [['render',Textvue_type_template_id_a6c8cf28_render]])

/* harmony default export */ var Text = (Text_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Select.vue?vue&type=template&id=7d78ea08


const Selectvue_type_template_id_7d78ea08_hoisted_1 = { class: "select-com" }
const Selectvue_type_template_id_7d78ea08_hoisted_2 = { class: "label" }
const Selectvue_type_template_id_7d78ea08_hoisted_3 = { class: "wrapper" }
const Selectvue_type_template_id_7d78ea08_hoisted_4 = ["value"]
const Selectvue_type_template_id_7d78ea08_hoisted_5 = ["value"]
const Selectvue_type_template_id_7d78ea08_hoisted_6 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "icon" }, null, -1)

function Selectvue_type_template_id_7d78ea08_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Selectvue_type_template_id_7d78ea08_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", Selectvue_type_template_id_7d78ea08_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.label), 1),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Selectvue_type_template_id_7d78ea08_hoisted_3, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
        class: "select",
        value: $props.value,
        onChange: _cache[0] || (_cache[0] = (...args) => ($options.select && $options.select(...args)))
      }, [
        (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.options, (option, index) => {
          return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
            key: index,
            value: option.value
          }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(option.name), 9, Selectvue_type_template_id_7d78ea08_hoisted_5))
        }), 128))
      ], 40, Selectvue_type_template_id_7d78ea08_hoisted_4),
      Selectvue_type_template_id_7d78ea08_hoisted_6
    ])
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Select.vue?vue&type=template&id=7d78ea08

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Select.vue?vue&type=script&lang=js

/* harmony default export */ var Selectvue_type_script_lang_js = ({
  props: {
    label: { type: String, default: "" },
    value: { type: String, default: "" },
    options: { type: Array, default: () => [] },
  },
  emits: ["change"],

  methods: {
    select(e) {
      this.$emit("change", e.target.value);
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Select.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Select.vue





const Select_exports_ = /*#__PURE__*/exportHelper_default()(Selectvue_type_script_lang_js, [['render',Selectvue_type_template_id_7d78ea08_render]])

/* harmony default export */ var Select = (Select_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Textarea.vue?vue&type=template&id=624fdce1


const Textareavue_type_template_id_624fdce1_hoisted_1 = { class: "area textarea-com" }
const Textareavue_type_template_id_624fdce1_hoisted_2 = { class: "label" }
const Textareavue_type_template_id_624fdce1_hoisted_3 = ["value", "placeholder", "readonly", "disabled"]

function Textareavue_type_template_id_624fdce1_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Textareavue_type_template_id_624fdce1_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", Textareavue_type_template_id_624fdce1_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.label), 1),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
      class: "textarea",
      value: $props.value,
      placeholder: $props.placeholder,
      readonly: $props.readonly,
      disabled: $props.disabled,
      onInput: _cache[0] || (_cache[0] = (...args) => ($options.input && $options.input(...args)))
    }, null, 40, Textareavue_type_template_id_624fdce1_hoisted_3)
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Textarea.vue?vue&type=template&id=624fdce1

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Textarea.vue?vue&type=script&lang=js

/* harmony default export */ var Textareavue_type_script_lang_js = ({
  props: {
    label: { type: String, default: "" },
    value: { type: String, default: "" },
    placeholder: { type: String, default: "" },
    readonly: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ["change"],

  methods: {
    input(e) {
      this.$emit("change", e.target.value);
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Textarea.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Textarea.vue





const Textarea_exports_ = /*#__PURE__*/exportHelper_default()(Textareavue_type_script_lang_js, [['render',Textareavue_type_template_id_624fdce1_render]])

/* harmony default export */ var Textarea = (Textarea_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Slider.vue?vue&type=template&id=22419f04


const Slidervue_type_template_id_22419f04_hoisted_1 = { class: "slider slider-com" }
const Slidervue_type_template_id_22419f04_hoisted_2 = { class: "label" }
const Slidervue_type_template_id_22419f04_hoisted_3 = ["value", "min", "max", "step"]

function Slidervue_type_template_id_22419f04_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Slidervue_type_template_id_22419f04_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", Slidervue_type_template_id_22419f04_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.label), 1),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "range",
      class: "range",
      style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.bgStyle),
      value: $props.value,
      min: $props.min,
      max: $props.max,
      step: $props.step,
      onInput: _cache[0] || (_cache[0] = (...args) => ($options.input && $options.input(...args)))
    }, null, 44, Slidervue_type_template_id_22419f04_hoisted_3)
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Slider.vue?vue&type=template&id=22419f04

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Slider.vue?vue&type=script&lang=js

/* harmony default export */ var Slidervue_type_script_lang_js = ({
  props: {
    label: { type: String, default: "" },
    value: { type: Number, default: 0 },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    step: { type: Number, default: 1 },
    inactive: { type: String, default: "#dbdbdb" },
  },
  emits: ["change"],

  methods: {
    input(e) {
      this.$emit("change", +e.target.value);
    },
  },

  computed: {
    bgStyle() {
      const { value, min, max, inactive } = this;
      const progress = ((value - min) / (max - min)) * 100 + "%";
      return `background: linear-gradient(90deg, var(--wx-input-focus-color) 0% ${progress}, ${inactive} ${progress} 100%);`;
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Slider.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Slider.vue





const Slider_exports_ = /*#__PURE__*/exportHelper_default()(Slidervue_type_script_lang_js, [['render',Slidervue_type_template_id_22419f04_render]])

/* harmony default export */ var Slider = (Slider_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Datepicker.vue?vue&type=template&id=bbd6e2ec


const Datepickervue_type_template_id_bbd6e2ec_hoisted_1 = { class: "datepicker datepicker-com" }
const Datepickervue_type_template_id_bbd6e2ec_hoisted_2 = { class: "label" }
const Datepickervue_type_template_id_bbd6e2ec_hoisted_3 = { class: "input-wrapper" }
const Datepickervue_type_template_id_bbd6e2ec_hoisted_4 = ["value", "placeholder", "readonly"]
const Datepickervue_type_template_id_bbd6e2ec_hoisted_5 = {
  key: 0,
  class: "wrapper",
  ref: "node"
}
const Datepickervue_type_template_id_bbd6e2ec_hoisted_6 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "icon" }, null, -1)

function Datepickervue_type_template_id_bbd6e2ec_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Calendar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Calendar")

  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Datepickervue_type_template_id_bbd6e2ec_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", Datepickervue_type_template_id_bbd6e2ec_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.label), 1),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Datepickervue_type_template_id_bbd6e2ec_hoisted_3, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        type: "text",
        class: "input",
        value: $options.formatDate,
        placeholder: $props.placeholder,
        readonly: $props.readonly,
        onFocus: _cache[0] || (_cache[0] = (...args) => ($options.focus && $options.focus(...args))),
        onBlur: _cache[1] || (_cache[1] = (...args) => ($options.blur && $options.blur(...args)))
      }, null, 40, Datepickervue_type_template_id_bbd6e2ec_hoisted_4),
      (_ctx.show)
        ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Datepickervue_type_template_id_bbd6e2ec_hoisted_5, [
            Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Calendar, {
              date: $props.value,
              value: $props.value,
              onChange: $options.selectDate
            }, null, 8, ["date", "value", "onChange"])
          ], 512))
        : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
      Datepickervue_type_template_id_bbd6e2ec_hoisted_6
    ])
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Datepicker.vue?vue&type=template&id=bbd6e2ec

// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Calendar.vue?vue&type=template&id=63bd24b9


const Calendarvue_type_template_id_63bd24b9_hoisted_1 = { class: "calendar calendar-com" }
const Calendarvue_type_template_id_63bd24b9_hoisted_2 = { class: "controls" }
const Calendarvue_type_template_id_63bd24b9_hoisted_3 = { class: "month" }
const Calendarvue_type_template_id_63bd24b9_hoisted_4 = { class: "days" }
const Calendarvue_type_template_id_63bd24b9_hoisted_5 = ["data-index"]

function Calendarvue_type_template_id_63bd24b9_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Calendarvue_type_template_id_63bd24b9_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Calendarvue_type_template_id_63bd24b9_hoisted_2, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
        class: "icon mdi mdi-chevron-left",
        onClick: _cache[0] || (_cache[0] = $event => ($options.changeMonth(-1)))
      }),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Calendarvue_type_template_id_63bd24b9_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($options.currentDate), 1),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
        class: "icon mdi mdi-chevron-right",
        onClick: _cache[1] || (_cache[1] = $event => ($options.changeMonth(1)))
      })
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Calendarvue_type_template_id_63bd24b9_hoisted_4, [
      (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($data.dayNames, (day, index) => {
        return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
          class: "day",
          key: index
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(day), 1))
      }), 128))
    ]),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: "dates",
      onClick: _cache[2] || (_cache[2] = (...args) => ($options.selectDate && $options.selectDate(...args)))
    }, [
      (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($options.dates(), (date, index) => {
        return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
          class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["date", date.c]),
          key: index,
          "data-index": index
        }, [
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(date.v), 1)
        ], 10, Calendarvue_type_template_id_63bd24b9_hoisted_5))
      }), 128))
    ])
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Calendar.vue?vue&type=template&id=63bd24b9

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/locales/en.js
/* eslint-disable */

const en_days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

let en_data = {
  __dates: {
    months,
    days: en_days,
  },
};

function wrapper() {
  return {
    _(key) {
      return en_data[key] || key;
    },
    __(group, key) {
      const block = en_data[group];
      return block ? block[key] || key : key;
    },
    extend(values) {
      en_data = { ...en_data, ...values };
      return this;
    },
  };
}

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Calendar.vue?vue&type=script&lang=js





/* harmony default export */ var Calendarvue_type_script_lang_js = ({
  props: ["value", "date", "startOnMonday"],
  emits: ["change"],
  setup() {
    const locDates = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["inject"])(LocaleContext, null) || wrapper())._("__dates");
    return { locDates };
  },
  data() {
    const days = this.locDates.days;
    const shift = this.startOnMonday ? 1 : 0;
    return {
      v: this.value || null,
      d: this.date || new Date(),
      shiftDays: shift,
      dayNames: shift ? days : days.slice(1).concat(days[6]),
      month: null,
      year: null,
    };
  },

  methods: {
    changeMonth(dir) {
      const temp = new Date(this.d);
      temp.setMonth(temp.getMonth() + dir);
      this.d = temp;
    },

    hashDate(d) {
      if (!d) return 0;
      return d.getFullYear() * 12 * 40 + d.getMonth() * 40 + d.getDate();
    },

    selectDate(e) {
      let ind = e.target.dataset.index;
      if (!ind) ind = e.target.parentNode.dataset.index;
      if (!ind) return;

      const temp = new Date(this.start);
      temp.setDate(temp.getDate() + ind * 1);
      this.v = temp;
      this.$emit("change", temp);
    },

    dates() {
      const date = this.d;
      const value = this.v;

      this.year = date.getFullYear();
      this.month = date.getMonth();

      this.start = new Date(date);
      this.start.setDate(1);
      const sDay = -this.start.getDay() - this.shiftDays + 2;
      this.start.setDate(sDay);

      const valueHash = this.hashDate(value);
      const now = new Date(this.start);

      const dates = [];

      for (let i = 0; i < 6 * 7; i++) {
        const nowDay = now.getDay();
        const nowMonth = now.getMonth();
        const weekDay = nowDay === 0 || nowDay === 6;
        const currentMonth = nowMonth === this.month;
        const selected = valueHash === this.hashDate(now);

        dates.push({
          v: now.getDate(),
          c:
            "date " +
            (selected ? "selected " : "") +
            (weekDay ? "weekend " : "") +
            (!currentMonth ? "outside " : ""),
        });

        now.setDate(now.getDate() + 1);
      }

      return dates;
    },
  },

  computed: {
    currentDate() {
      return this.locDates.months[this.month] + " " + this.year;
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Calendar.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Calendar.vue





const Calendar_exports_ = /*#__PURE__*/exportHelper_default()(Calendarvue_type_script_lang_js, [['render',Calendarvue_type_template_id_63bd24b9_render]])

/* harmony default export */ var Calendar = (Calendar_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Datepicker.vue?vue&type=script&lang=js



function zeros(value) {
  const str = value.toString();
  return str.length === 1 ? "0" + str : str;
}

/* harmony default export */ var Datepickervue_type_script_lang_js = ({
  components: {
    Calendar: Calendar,
  },

  props: {
    id: { default: "" },
    label: { default: "" },
    placeholder: { default: "" },
    format: {
      type: Function,
      default: (v) =>
        v.getFullYear() +
        "." +
        zeros(v.getMonth() + 1) +
        "." +
        zeros(v.getDate()),
    },
    parse: { type: Function, default: (v) => new Date(v) },
    value: { default: new Date() },
    readonly: { default: false },
  },
  emits: ["change"],

  data: () => ({
    show: false,
  }),

  methods: {
    selectDate(v) {
      this.show = false;
      this.$emit("change", v);
    },

    focus() {
      this.show = true;
    },

    blur(e) {
      if (!this.readonly) {
        const v = e.target.value;
        const d = this.parse(v);
        if (this.isDate(d)) {
          this.$emit("change", d);
        }
      }
    },

    isDate(date) {
      return date instanceof Date && !isNaN(date.valueOf());
    },

    down(e) {
      if (this.$refs.node && !this.$refs.node.contains(e.target)) {
        this.show = false;
      }
    },
  },

  mounted() {
    document.body.addEventListener("mousedown", this.down);
  },

  beforeUnmount() {
    document.body.removeEventListener("mousedown", this.down);
  },

  computed: {
    formatDate() {
      return this.value ? this.format(this.value) : "";
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Datepicker.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Datepicker.vue





const Datepicker_exports_ = /*#__PURE__*/exportHelper_default()(Datepickervue_type_script_lang_js, [['render',Datepickervue_type_template_id_bbd6e2ec_render]])

/* harmony default export */ var Datepicker = (Datepicker_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Counter.vue?vue&type=template&id=3a232d90


const Countervue_type_template_id_3a232d90_hoisted_1 = { class: "counter counter-com" }
const Countervue_type_template_id_3a232d90_hoisted_2 = { class: "label" }
const Countervue_type_template_id_3a232d90_hoisted_3 = { class: "controls" }
const Countervue_type_template_id_3a232d90_hoisted_4 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("svg", {
  class: "dec",
  width: "12",
  height: "2",
  viewBox: "0 0 12 2",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, [
  /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", { d: "M11.2501 1.74994H0.750092V0.249939H11.2501V1.74994Z" })
], -1)
const Countervue_type_template_id_3a232d90_hoisted_5 = [
  Countervue_type_template_id_3a232d90_hoisted_4
]
const Countervue_type_template_id_3a232d90_hoisted_6 = ["value"]
const Countervue_type_template_id_3a232d90_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("svg", {
  class: "inc",
  width: "12",
  height: "12",
  viewBox: "0 0 12 12",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, [
  /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", { d: "M11.2501\r\n\t\t\t\t\t6.74994H6.75009V11.2499H5.25009V6.74994H0.750092V5.24994H5.25009V0.749939H6.75009V5.24994H11.2501V6.74994Z" })
], -1)
const Countervue_type_template_id_3a232d90_hoisted_8 = [
  Countervue_type_template_id_3a232d90_hoisted_7
]

function Countervue_type_template_id_3a232d90_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Countervue_type_template_id_3a232d90_hoisted_1, [
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", Countervue_type_template_id_3a232d90_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])($props.label), 1),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Countervue_type_template_id_3a232d90_hoisted_3, [
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        class: "btn btn-dec",
        onClick: _cache[0] || (_cache[0] = (...args) => ($options.dec && $options.dec(...args)))
      }, Countervue_type_template_id_3a232d90_hoisted_5),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['input', { error: _ctx.error }]),
        type: "text",
        value: $props.value,
        onInput: _cache[1] || (_cache[1] = (...args) => ($options.input && $options.input(...args)))
      }, null, 42, Countervue_type_template_id_3a232d90_hoisted_6),
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        class: "btn btn-inc",
        onClick: _cache[2] || (_cache[2] = (...args) => ($options.inc && $options.inc(...args)))
      }, Countervue_type_template_id_3a232d90_hoisted_8)
    ])
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Counter.vue?vue&type=template&id=3a232d90

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Counter.vue?vue&type=script&lang=js

/* harmony default export */ var Countervue_type_script_lang_js = ({
  props: {
    label: { type: String, default: "" },
    value: { type: Number, default: 0 },
    min: { type: Number, default: 1 },
    max: { type: Number, default: Infinity },
    step: { type: Number, default: 1 },
  },
  emits: ["change"],

  data: () => ({
    digits: new RegExp("^[0-9]+$"),
    error: false,
  }),

  methods: {
    inc() {
      if (this.value >= this.max) return;
      const v = this.value + this.step;
      this.$emit("change", v);
    },

    dec() {
      if (this.value <= this.min) return;
      const v = this.value - this.step;
      this.$emit("change", v);
    },

    input(e) {
      const v = e.target.value;
      if (this.digits.test(v)) {
        this.error = false;
        this.$emit("change", v);
      } else {
        this.error = true;
      }
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Counter.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Counter.vue





const Counter_exports_ = /*#__PURE__*/exportHelper_default()(Countervue_type_script_lang_js, [['render',Countervue_type_template_id_3a232d90_render]])

/* harmony default export */ var Counter = (Counter_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/sidebar/Links.vue?vue&type=template&id=1835f434


const Linksvue_type_template_id_1835f434_hoisted_1 = { class: "link-com" }
const Linksvue_type_template_id_1835f434_hoisted_2 = {
  key: 0,
  class: "links"
}
const Linksvue_type_template_id_1835f434_hoisted_3 = { class: "label" }
const Linksvue_type_template_id_1835f434_hoisted_4 = { class: "cell" }
const Linksvue_type_template_id_1835f434_hoisted_5 = { class: "task-name" }
const Linksvue_type_template_id_1835f434_hoisted_6 = { class: "cell" }
const Linksvue_type_template_id_1835f434_hoisted_7 = { class: "wrapper" }
const Linksvue_type_template_id_1835f434_hoisted_8 = ["value", "data-id"]
const Linksvue_type_template_id_1835f434_hoisted_9 = ["value"]
const Linksvue_type_template_id_1835f434_hoisted_10 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", { class: "icon-more" }, null, -1)
const Linksvue_type_template_id_1835f434_hoisted_11 = ["data-id"]

function Linksvue_type_template_id_1835f434_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Linksvue_type_template_id_1835f434_hoisted_1, [
    (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.linksData, (links, index) => {
      return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", { key: index }, [
        (links.data.length)
          ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", Linksvue_type_template_id_1835f434_hoisted_2, [
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", Linksvue_type_template_id_1835f434_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(links.title), 1),
              Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", {
                class: "table",
                onClick: _cache[1] || (_cache[1] = (...args) => ($options.click && $options.click(...args)))
              }, [
                (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(links.data, (obj, oindex) => {
                  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
                    key: oindex,
                    class: "row"
                  }, [
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", Linksvue_type_template_id_1835f434_hoisted_4, [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Linksvue_type_template_id_1835f434_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(obj.task.text || obj.task.textRight || obj.task.textLeft), 1)
                    ]),
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", Linksvue_type_template_id_1835f434_hoisted_6, [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", Linksvue_type_template_id_1835f434_hoisted_7, [
                        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
                          class: "select",
                          value: obj.link.type,
                          "data-id": obj.link.id,
                          onChange: _cache[0] || (_cache[0] = (...args) => ($options.select && $options.select(...args)))
                        }, [
                          (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.list, (item) => {
                            return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
                              key: item.id,
                              value: item.id
                            }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.text), 9, Linksvue_type_template_id_1835f434_hoisted_9))
                          }), 128))
                        ], 40, Linksvue_type_template_id_1835f434_hoisted_8),
                        Linksvue_type_template_id_1835f434_hoisted_10
                      ])
                    ]),
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [
                      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
                        class: "icon-delete",
                        "data-action": "delete-link",
                        "data-id": obj.link.id
                      }, null, 8, Linksvue_type_template_id_1835f434_hoisted_11)
                    ])
                  ]))
                }), 128))
              ])
            ]))
          : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
      ]))
    }), 128))
  ]))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/sidebar/Links.vue?vue&type=template&id=1835f434

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/sidebar/Links.vue?vue&type=script&lang=js

/* harmony default export */ var sidebar_Linksvue_type_script_lang_js = ({
  props: ["linksData"],

  emits: ["action"],

  data: () => ({
    list: [
      { id: 0, text: "End-to-start" },
      { id: 1, text: "Start-to-start" },
      { id: 2, text: "End-to-end" },
      { id: 3, text: "Start-to-end" },
    ],
  }),

  methods: {
    click(e) {
      const { action, id } = e.target.dataset;
      if (action) {
        this.$emit("action", { action, id });
      }
    },

    select(e) {
      const id = e.target.dataset.id;
      const value = e.target.value * 1;
      this.$emit("action", {
        action: "update-link",
        id,
        obj: { type: value },
      });
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/sidebar/Links.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/sidebar/Links.vue





const sidebar_Links_exports_ = /*#__PURE__*/exportHelper_default()(sidebar_Linksvue_type_script_lang_js, [['render',Linksvue_type_template_id_1835f434_render]])

/* harmony default export */ var sidebar_Links = (sidebar_Links_exports_);
// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/sidebar/Sidebar.vue?vue&type=script&lang=js

// import { getDiffer, getAdder } from "@dhtmlx/trial-lib-gantt";













// 保存任务信息
// import { editGantt } from "@/api/gantt";

// const addDay = getAdder("day");
// const diffDay = getDiffer("day");

/* harmony default export */ var Sidebarvue_type_script_lang_js = ({
  components: {
    GanttButton: Button,
    GanttText: Text,
    GanttTextarea: Textarea,
    GanttSelect: Select,
    Slider: Slider,
    Datepicker: Datepicker,
    Counter: Counter,
    Links: sidebar_Links,
  },

  props: ["compactMode", "taskTypes", "templates", "task", "links", "tasksMap"],

  setup() {
    return { t: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["inject"])(LocaleContext).__ };
  },
  methods: {
    hide() {
      if (!this.task.text) {
        this.$message.warning("任务名称不能为空");
        return;
      }
      let req = {};
      req.unid = this.task.id;
      req.commentsType = this.task.type ? this.task.type : "";
      req.comments = this.task.details;
      req.taskName = this.task.text;
      this.$emit("action", { action: "hide-details" });
      this.$emit("editGantt", req);
    },

    remove() {
      this.$emit("action", { action: "delete-task", id: this.task.id });
      this.$emit("action", { action: "hide-details" });
    },

    action(e) {
      this.$emit("action", e);
    },

    update(name, value) {
      const { task } = this;
      task[name] = value;

      switch (name) {
        case "start_date":
        case "end_date":
          // 如果选择的结束日期小于开始日期，则需要限制
          if (task.end_date.getTime() <= task.start_date.getTime()) {
            task.end_date = addDay(task.start_date, 1);
          }
          task.duration = diffDay(task.end_date, task.start_date);
          break;

        case "duration":
          task.duration = value * 1;
          task.end_date = addDay(task.start_date, task.duration);
          break;
      }

      this.$emit("action", { action: "update-task", id: task.id, obj: task });
    },
  },

  computed: {
    linksData() {
      const inLinks = this.links
        .filter((a) => a.target == this.task.id)
        .map((link) => ({ link, task: this.tasksMap[link.source] }));

      const outLinks = this.links
        .filter((a) => a.source == this.task.id)
        .map((link) => ({ link, task: this.tasksMap[link.target] }));

      return [
        { title: this.t("gantt", "Predecessors"), data: inLinks },
        { title: this.t("gantt", "Successors"), data: outLinks },
      ];
    },

    milestone() {
      return this.task.type === "milestone";
    },

    template() {
      return this.templates && this.templates.sidebarForm;
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/sidebar/Sidebar.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/sidebar/Sidebar.vue





const Sidebar_exports_ = /*#__PURE__*/exportHelper_default()(Sidebarvue_type_script_lang_js, [['render',Sidebarvue_type_template_id_e711f5ba_render]])

/* harmony default export */ var Sidebar = (Sidebar_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/TimeScale.vue?vue&type=template&id=44b8c9e3


function TimeScalevue_type_template_id_44b8c9e3_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "scale scale-com",
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])($options.scaleStyle)
  }, [
    (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])($props.scales.rows, (row, ind) => {
      return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
        key: ind,
        class: "row",
        style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ height: `${row.height}px` })
      }, [
        (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(row.cells, (cell, index) => {
          return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
            key: index,
            class: "cell",
            style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ width: `${cell.width}px` })
          }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(cell.width != 0 ? cell.value : ""), 5))
        }), 128))
      ], 4))
    }), 128))
  ], 4))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/TimeScale.vue?vue&type=template&id=44b8c9e3

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/TimeScale.vue?vue&type=script&lang=js

/* harmony default export */ var TimeScalevue_type_script_lang_js = ({
  props: ["scales", "scrollLeft"],

  computed: {
    scaleStyle() {
      return {
        width: `${this.scales.width}px`,
        left: `${-this.scrollLeft}px`,
      };
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/TimeScale.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/TimeScale.vue





const TimeScale_exports_ = /*#__PURE__*/exportHelper_default()(TimeScalevue_type_script_lang_js, [['render',TimeScalevue_type_template_id_44b8c9e3_render]])

/* harmony default export */ var TimeScale = (TimeScale_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Tooltip.vue?vue&type=template&id=b80bfda4


function Tooltipvue_type_template_id_b80bfda4_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "area tooltip-com",
    ref: "area",
    onMousemove: _cache[0] || (_cache[0] = (...args) => ($options.move && $options.move(...args)))
  }, [
    ((_ctx.id && $props.content) || _ctx.tooltip)
      ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
          key: 0,
          class: "tooltip",
          ref: "tooltipNode",
          style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({ top: _ctx.pos.top + 'px', left: _ctx.pos.left + 'px' })
        }, [
          (_ctx.id)
            ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])($props.content), {
                key: 0,
                data: _ctx.tooltipData
              }, null, 8, ["data"]))
            : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], { key: 1 }, [
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tooltip), 1)
              ], 64))
        ], 4))
      : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true),
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")
  ], 544))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Tooltip.vue?vue&type=template&id=b80bfda4

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/Tooltip.vue?vue&type=script&lang=js

/* harmony default export */ var Tooltipvue_type_script_lang_js = ({
  props: {
    content: { default: null },
    data: { default: null },
  },

  data: () => ({
    id: null,
    tooltip: null,
    tooltipData: null,
    tooltipNode: null,
    target: null,
    targetCoords: null,
    areaCoords: null,
    pos: null,
  }),

  methods: {
    locate(node) {
      while (node) {
        if (node.getAttribute) {
          const id = node.getAttribute("data-tooltip-id");
          const tooltip = node.getAttribute("data-tooltip");
          if (id || tooltip) return { id, tooltip, target: node };
        }
        node = node.parentNode;
      }

      return { id: null, tooltip: null, target: null };
    },

    move(e) {
      const data = this.locate(e.target);

      this.id = data.id;
      this.tooltip = data.tooltip;
      this.target = data.target;

      if (!this.id && !this.tooltip) return;

      if (this.id && this.data) {
        this.tooltipData = this.data(this.id);
      }

      this.targetCoords = this.target.getBoundingClientRect();
      this.areaCoords = this.$refs.area.getBoundingClientRect();

      const top =
        this.targetCoords.top +
        this.targetCoords.height -
        this.areaCoords.top +
        5;
      const left = this.targetCoords.left - this.areaCoords.left;

      this.pos = { top, left };
    },
  },

  updated() {
    if (this.$refs.tooltipNode) {
      const node = this.$refs.tooltipNode;
      const tooltipCoords = node.getBoundingClientRect();
      if (tooltipCoords.right >= this.areaCoords.right) {
        this.pos.left = this.areaCoords.width - tooltipCoords.width - 5;
      }
      if (tooltipCoords.bottom >= this.areaCoords.bottom) {
        this.pos.top = this.targetCoords.top - tooltipCoords.height - 5;
      }
    }
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Tooltip.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/Tooltip.vue





const Tooltip_exports_ = /*#__PURE__*/exportHelper_default()(Tooltipvue_type_script_lang_js, [['render',Tooltipvue_type_template_id_b80bfda4_render]])

/* harmony default export */ var Tooltip = (Tooltip_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/IconButton.vue?vue&type=template&id=78682290


function IconButtonvue_type_template_id_78682290_render(_ctx, _cache, $props, $setup, $data, $options) {
  return (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['icon-btn-com', 'button', $props.appearance]),
    onClick: _cache[0] || (_cache[0] = $event => (_ctx.$emit('click')))
  }, [
    ($props.icon)
      ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
          key: 0,
          class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(['icon', $props.icon])
        }, null, 2))
      : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
  ], 2))
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/IconButton.vue?vue&type=template&id=78682290

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/IconButton.vue?vue&type=script&lang=js

/* harmony default export */ var IconButtonvue_type_script_lang_js = ({
  props: {
    appearance: { type: String, default: "primary" },
    icon: { type: String, default: "" },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/IconButton.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/IconButton.vue





const IconButton_exports_ = /*#__PURE__*/exportHelper_default()(IconButtonvue_type_script_lang_js, [['render',IconButtonvue_type_template_id_78682290_render]])

/* harmony default export */ var IconButton = (IconButton_exports_);
// CONCATENATED MODULE: ./packages/gantt/src/gantt/state/local.js
/* eslint-disable */

// import { LocalData, LocalState } from "../utils/es6";
// import { LocalData } from "@dhtmlx/trial-lib-gantt";


class local_VueLocalData extends lib_LocalData {
  constructor(vm) {
    super(vm.$emit.bind(vm));
    this._vm = vm;
  }
  updateStore(obj) {
    super.updateStore(obj);
    for (var key in obj) {
      const fullKey = key + 'State';
      if (typeof this._vm[fullKey] !== 'undefined')
        this._vm[fullKey] = this.state[key];
    }
  }
}

class local_VueLocalState extends LocalState {
  constructor(vm) {
    const wrapper = (v, n) => {
      let h = [];
      return {
        set: (nv) => {
          if (v !== nv) {
            v = vm[n] = nv;
            h.forEach((x) => x(nv));
          }
        },
        subscribe: (x) => {
          h.push(x);
          x(v);
        },
      };
    };
    super(wrapper);
  }
  getValues() {
    const data = super.getState();
    const out = {};
    for (var key in data) data[key].subscribe((v) => (out[key] = v));

    return out;
  }
  actions(store, dispatch) {
    return super.actions(store, dispatch, external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"]);
  }
}

// CONCATENATED MODULE: ./packages/gantt/src/gantt/locales/en.js
/* eslint-disable */
/* harmony default export */ var en = ({
  gantt: {
    // Header
    'Task name': 'Task name',
    'Start time': 'Start time',
    Duration: 'Duration',

    // Sidebar
    Save: 'Save',
    Delete: 'Delete',
    Name: 'Name',
    Description: 'Description',
    Type: 'Type',
    'Start date': 'Start date',
    'End date': 'End date',
    // Duration: "Duration",
    Progress: 'Progress',
    Predecessors: 'Predecessors',
    Successors: 'Successors',
  },
});

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/components/Gantt.vue?vue&type=script&lang=js











// import { normalizeColumns } from "@dhtmlx/trial-lib-gantt";
// 构造左边任务栏改成调用自己写lib函数


// 英语文本


// export LocaseContext = Symbol("WX Locale"); 设置provide key


/* harmony default export */ var Ganttvue_type_script_lang_js = ({
    name: "Gantt",
    setup(props, cte) {
        // 根据inject判断是否有有为gantt提供一个语言的provider组件
        const check = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["inject"])(LocaleContext, null);
        // 如果没有提供本地化的上下文，则默认使用英文的本地化, key值为 Symbol("WX Locale")
        if (!check) Object(external_commonjs_vue_commonjs2_vue_root_Vue_["provide"])(LocaleContext, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["readonly"])(wrapper().extend(en)));
    },
    components: {
        Grid: Grid,
        Chart: Chart,
        Sidebar: Sidebar,
        TimeScale: TimeScale,
        Tooltip: Tooltip,
        IconButton: IconButton,
    },

    props: {
        templates: {
            type: Object, default: () => {
            }
        },
        markers: {type: Array, default: () => []},
        taskTypes: {
            type: Array,
            default: () => [
                {value: "task", name: "默认"},
                {value: "milestone", name: "里程碑"},
                {value: "delay", name: "延期"},
            ],
        },
        tasks: {type: Array, default: () => []},
        links: {type: Array, default: () => []},
        scales: {type: Array, default: () => []},
        columns: {type: Array, default: () => []},
        start: {type: Date, default: null},
        end: {type: Date, default: null},
        cellWidth: {type: Number, default: 100},
        cellHeight: {type: Number, default: 38},
        scaleHeight: {type: Number, default: 30},
        readonly: {type: [Boolean, Object], default: false},
        grid: {type: [Boolean, Number], default: true},
        tooltip: {type: Object, default: null},
        borders: {type: String, default: "full"},
    },

    beforeCreate() {
        this.store = new local_VueLocalData(this);
        const propDfns = this.$options.props;
        Object.keys(propDfns).map((p) => {
            if (
                !(p in this.$options.props) &&
                propDfns[p].default != null &&
                typeof propDfns[p].default !== "function"
            ) {
               // this.$options.propsData[p] = propDfns[p].default;
            }
        });
        // this.$set(this, "$props", this.$options.propsData);
        // this.$props = this.$options.propsData;
        console.log(this.columns)
        let propsData = {
            borders: this.borders,
            cellHeight: this.cellHeight,
            cellWidth: this.cellWidth,
            columns: this.columns,
            grid: true,
            links: this.links,
            readonly: false,
            scaleHeight: this.scaleHeight,
            scales: this.scales,
            tasks: this.tasks,
        }
        this.store.init(propsData);

        this.state = new local_VueLocalState(this);
        this.action = this.state.actions(this.store, this.$emit.bind(this));
    },
    data() {
        this.$emit("store", this.store);
        const columnsData = normalizeColumns(this.columns);
        const state = this.store.state;

        return {
            tasksState: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["markRaw"])(state.tasks),
            linksState: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["markRaw"])(state.links),
            scalesState: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["markRaw"])(state.scales),
            tasksMap: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["markRaw"])(state.tasksMap),

            compactWidth: 650,
            compactMode: true,

            columnsData,
            ...this.state.getValues(),
        };
    },

    watch: {
        cellWidth() {
            this.store.init(this.$options.props);
        },

        cellHeight() {
            this.store.init(this.$options.props);
        },

        scaleHeight() {
            this.store.init(this.$options.props);
        },

        tasks() {
            this.store.init(this.$options.props);
            this.tasksMap = this.store.state.tasksMap;
        },
    },

    methods: {
        getTooltipData(id) {
            return this.store.getTask(id);
        },

        resize(data) {
            this.compactMode = data[0].contentRect.width <= this.compactWidth;
        },
        editGantt(req) {
            this.$emit("editGantt", req);
        },
    },

    mounted() {
        this.ro = new ResizeObserver(this.resize);
        this.ro.observe(document.body);
    },

    unmounted() {
        this.ro.disconnect();
    },

    computed: {
        gridWidth() {
            return this.compactMode ? 50 : this.grid.width || 400;
        },

        readOnly() {
            const {readonly} = this;
            if (typeof readonly === "object") return readonly;

            return {
                noDrag: readonly,
                noEdit: readonly,
                noNewLink: readonly,
            };
        },

        fullWidth() {
            return this.scalesState.width;
        },

        fullHeight() {
            return this.tasksState.length * this.cellHeight;
        },

        renderTasks() {
            return this.tasksState.slice(this.dataStart, this.dataEnd);
        },

        markersData() {
            const {start, diff} = this.scalesState;
            return this.markers.map((marker) => ({
                ...marker,
                left: diff(marker.start, start) * this.cellWidth,
            }));
        },
    },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/Gantt.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/gantt/components/Gantt.vue





const Gantt_exports_ = /*#__PURE__*/exportHelper_default()(Ganttvue_type_script_lang_js, [['render',Ganttvue_type_template_id_135873f3_render]])

/* harmony default export */ var Gantt = (Gantt_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/MaterialTheme.vue?vue&type=template&id=36d58d8a


const MaterialThemevue_type_template_id_36d58d8a_hoisted_1 = {
  key: 0,
  class: "wx-material",
  style: {"height":"100%","width":"100%"}
}

function MaterialThemevue_type_template_id_36d58d8a_render(_ctx, _cache) {
  return (this.$slots.default)
    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", MaterialThemevue_type_template_id_36d58d8a_hoisted_1, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")
      ]))
    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/MaterialTheme.vue?vue&type=template&id=36d58d8a

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/MaterialTheme.vue

const script = {}


const MaterialTheme_exports_ = /*#__PURE__*/exportHelper_default()(script, [['render',MaterialThemevue_type_template_id_36d58d8a_render]])

/* harmony default export */ var MaterialTheme = (MaterialTheme_exports_);
// CONCATENATED MODULE: ./node_modules/vue-loader-v16/dist/templateLoader.js??ref--5!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/gantt/wx/DefaultTheme.vue?vue&type=template&id=86d2b2d0


const DefaultThemevue_type_template_id_86d2b2d0_hoisted_1 = {
  key: 0,
  class: "wx-default",
  style: {"height":"100%"}
}

function DefaultThemevue_type_template_id_86d2b2d0_render(_ctx, _cache) {
  return (this.$slots.default)
    ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DefaultThemevue_type_template_id_86d2b2d0_hoisted_1, [
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")
      ]))
    : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)
}
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/DefaultTheme.vue?vue&type=template&id=86d2b2d0

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/DefaultTheme.vue

const DefaultTheme_script = {}


const DefaultTheme_exports_ = /*#__PURE__*/exportHelper_default()(DefaultTheme_script, [['render',DefaultThemevue_type_template_id_86d2b2d0_render]])

/* harmony default export */ var DefaultTheme = (DefaultTheme_exports_);
// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/locales/ru.js
/* eslint-disable */

const ru_days = ['Вск', 'Пон', 'Вт', 'Срд', 'Чет', 'Пт', 'Суб'];

const ru_months = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

let ru_data = {
  __dates: {
    months: ru_months,
    days: ru_days,
  },
};

function ru_wrapper() {
  return {
    _(key) {
      return ru_data[key] || key;
    },
    __(group, key) {
      const block = ru_data[group];
      return block ? block[key] || key : key;
    },
    extend(values) {
      ru_data = { ...ru_data, ...values };
      return this;
    },
  };
}

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/RULocale.js
/* eslint-disable */





/* harmony default export */ var RULocale = ({
  setup(props) {
    if (props.words)
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["provide"])(LocaleContext, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["readonly"])(ru_wrapper().extend(props.words)));
    else Object(external_commonjs_vue_commonjs2_vue_root_Vue_["provide"])(LocaleContext, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["readonly"])(ru_wrapper()));
  },
  props: ['words'],
  render() {
    return this.$slots.default[0];
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/ENLocale.js
/* eslint-disable */





/* harmony default export */ var ENLocale = ({
  setup(props) {
    if (props.words)
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["provide"])(LocaleContext, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["readonly"])(wrapper().extend(props.words)));
    else Object(external_commonjs_vue_commonjs2_vue_root_Vue_["provide"])(LocaleContext, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["readonly"])(wrapper()));
  },
  props: ['words'],
  render() {

    console.log(this.$slots.default[0])
    debugger
    return this.$slots.default[0];
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/locales/cn.js
/* eslint-disable */
const cn_days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

const cn_months = [
  '一月',
  '二月',
  '三月',
  '四月',
  '五月',
  '六月',
  '七月',
  '八月',
  '九月',
  '十月',
  '十一月',
  '十二月',
];

let cn_data = {
  __dates: {
    months: cn_months,
    days: cn_days,
  },
};

function cn_wrapper() {
  return {
    _(key) {
      return cn_data[key] || key;
    },
    __(group, key) {
      const block = cn_data[group];
      return block ? block[key] || key : key;
    },
    extend(values) {
      cn_data = { ...cn_data, ...values };
      return this;
    },
  };
}

// CONCATENATED MODULE: ./packages/gantt/src/gantt/wx/CNLocale.js
/* eslint-disable */




/* harmony default export */ var CNLocale = ({
  setup(props) {
    if (props.words)
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["provide"])(LocaleContext, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["readonly"])(cn_wrapper().extend(props.words)));
    else Object(external_commonjs_vue_commonjs2_vue_root_Vue_["provide"])(LocaleContext, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["readonly"])(cn_wrapper()));
  },
  props: ['words'],
  render() {
    return this.$slots.default()[0];
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/locales/ru.js
/* eslint-disable */
/* harmony default export */ var ru = ({
	gantt: {
		// Header
		"Task name": "Название",
		"Start time": "Начало",
		Duration: "Длительность",

		// Sidebar
		Save: "Сохранить",
		Delete: "Удалить",
		Name: "Задача",
		Description: "Описание",
		Type: "Тип",
		"Start Date": "Дата выполнения",
		"End Date": "Дата окончания",
		// Duration: "Длительность",
		Progress: "Прогресс",
		Predecessors: "Предшественники",
		Successors: "Преемники",
	},
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/locales/cn.js
/* eslint-disable */
/* harmony default export */ var cn = ({
  gantt: {
    // Header
    'Task name': '任务名称',
    'Start time': '开始时间',
    Duration: '工期',
    FixDuration: '工期',

    // Sidebar
    Save: '保存',
    Delete: '删除',
    Name: '任务名称',
    Description: '描述',
    TypeDescription: '备注内容',
    Type: '备注类型',
    'Start Date': '开始日期',
    'End Date': '结束日期',
    // Duration: "期间",
    Progress: '进度',
    Predecessors: '前辈',
    Successors: '后继者',
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/gantt/main.js
/* eslint-disable */


/* harmony default export */ var gantt_main = (Gantt);






















const wx = {
  GanttButton: Button,
  Calendar: Calendar,
  Counter: Counter,
  Datepicker: Datepicker,
  GanttSelect: Select,
  Slider: Slider,
  GanttText: Text,
  GanttTextarea: Textarea,
  Tooltip: Tooltip,

  MaterialTheme: MaterialTheme,
  DefaultTheme: DefaultTheme,

  RULocale: RULocale,
  ENLocale: ENLocale,
  CNLocale: CNLocale,
};

const locales = { ru: ru, en: en, cn: cn };



// CONCATENATED MODULE: ./packages/gantt/src/gantt/common/data.js
/* eslint-disable */
const weekScaleTemplate = (a, b) => {
  return `${a.getMonth()} - ${b.getMonth()}`;
};

const dayStyle = (a) => {
  return a.getDay() == 5 ? 'sday' : '';
};

const complexScales = [
  { unit: 'year', step: 1, format: 'yyyy' },
  { unit: 'month', step: 2, format: 'MMMM yyy' },
  { unit: 'week', step: 1, format: 'w' },
  { unit: 'day', step: 1, format: 'd', css: dayStyle },
];

const simpleColumns = [
  { name: 'text', label: 'Task name', width: '100%' },
];

function getData(prefix, maxSize, maxYears) {
  maxYears = maxYears || 100;
  maxSize = maxSize || 50;
  prefix = prefix || '';
  const tasks = [];
  for (let i = 1; i <= maxSize; i++) {
    const ii = i % (365 * maxYears);

    let start = 2 + ii - (ii >= 13 ? 12 : 0);
    let end = start + 1 + Math.round(Math.random() * 2);
    tasks.push({
      id: i,
      start_date: new Date(2020, 2, start),
      end_date: new Date(2020, 2, end),
      text: prefix + 'Task ' + i,
      progress: Math.round((100 * i) / maxSize),
      parent: 0,
      type: 'task',
    });
  }

  tasks[3].parent = 3;
  tasks[4].parent = 3;
  tasks[5].parent = 3;
  tasks[6].parent = 6;
  tasks[7].parent = 6;
  tasks[8].parent = 6;
  tasks[9].parent = 9;
  tasks[10].parent = 9;
  tasks[11].parent = 9;

  tasks[3].type = 'project';
  tasks[15].type = 'milestone';

  const links = [
    { id: 1, source: 3, target: 4, type: 0 },
    { id: 2, source: 1, target: 2, type: 0 },
    { id: 21, source: 8, target: 1, type: 1 },
    { id: 22, source: 1, target: 6, type: 0 },
    { id: 3, source: 5, target: 6, type: 3 },
    { id: 4, source: 8, target: 6, type: 1 },
  ];

  const scales = [{ unit: 'day', step: 1, format: 'd', css: dayStyle }];

  const columns = [
    { name: 'text', label: 'Task name', width: '100%', padding: '0 0 0 25px' },
    { name: 'start', label: 'Start time', align: 'center' },
    { name: 'duration', label: 'Duration', width: '70px', align: 'center' },
    // 添加子节点的列
    { name: 'add-task', label: '', width: '50px', align: 'center' },
  ];

  return { tasks, links, scales, columns };
}

// EXTERNAL MODULE: ./node_modules/_date-fns@2.28.0@date-fns/differenceInDays/index.js
var _date_fns_2_28_0_date_fns_differenceInDays = __webpack_require__("58ee");
var differenceInDays_default = /*#__PURE__*/__webpack_require__.n(_date_fns_2_28_0_date_fns_differenceInDays);

// CONCATENATED MODULE: ./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./packages/gantt/src/main.vue?vue&type=script&lang=js




const { CNLocale: mainvue_type_script_lang_js_CNLocale, MaterialTheme: mainvue_type_script_lang_js_MaterialTheme } = wx;



/* harmony default export */ var gantt_src_mainvue_type_script_lang_js = ({
  name: "gantt",
  components: {
    Gantt: Gantt,
    CNLocale: mainvue_type_script_lang_js_CNLocale,
    MaterialTheme: mainvue_type_script_lang_js_MaterialTheme,
  },
  props: ["taskData"],
  data: () => ({
    data: {},
    locales: locales,
    borders: "full",
    cellHeight: 38,
  }),
  created() {
    console.log(this.taskData);
    this.data = this.genTaskData(this.taskData);
      console.log(this.data);
  },
  methods: {
    // 保存gante图的时候时候的回调
    editGantt(req) {
      this.$emit("editGantt", req);
    },
    // 生成任务数据
    genTaskData(data) {
      if (!data) {
        return;
      }
      const tasks = [];
      data.forEach((task) => {
        let startDate = new Date(task.startTime);
        // let endDate = new Date(task.endTime);
        let endDate = addDays(new Date(task.endTime), 1);
        startDate.setHours(0);
        startDate.setMinutes(0);
        startDate.setSeconds(0);
        endDate.setHours(0);
        endDate.setMinutes(0);
        endDate.setSeconds(0);
        if (differenceInDays_default()(endDate, startDate) == 0) {
          endDate = addDays(startDate, 1);
        }
        tasks.push({
          id: task.unid,
          details: task.comments,
          start_date: startDate,
          end_date: endDate,
          text: task.taskName,
          progress: 100,
          parent: task.punid,
          type: task.commentsType,
          fixDuration: task.durationDate ? task.durationDate.split(".")[0] : "",
        });
      });
      const links = [];
      // const scales = [{ unit: "day", step: 1, format: "d", css: dayStyle }];
      const scales = [
        { unit: "month", step: 1, format: "MMMM, yyy" },
        { unit: "week", step: 1, format: "第w周" },
        { unit: "day", step: 1, format: "MM-dd, eeee", css: dayStyle },
      ];
      const columns = [
        {
          name: "text",
          label: "Task name",
          width: "100%",
          padding: "0 0 0 25px",
        },
        { name: "start", label: "Start time", align: "center" },
        // { name: "duration", label: "Duration", width: "70px", align: "center" },
        {
          name: "fixduration",
          label: "FixDuration",
          width: "70px",
          align: "center",
        },
        // 添加子节点的列
        // { name: "add-task", label: "", width: "50px", align: "center" },
      ];
      return { tasks, links, scales, columns };
    },
  },
});

// CONCATENATED MODULE: ./packages/gantt/src/main.vue?vue&type=script&lang=js
 
// CONCATENATED MODULE: ./packages/gantt/src/main.vue





const gantt_src_main_exports_ = /*#__PURE__*/exportHelper_default()(gantt_src_mainvue_type_script_lang_js, [['render',mainvue_type_template_id_13558110_render]])

/* harmony default export */ var gantt_src_main = (gantt_src_main_exports_);
// CONCATENATED MODULE: ./packages/gantt/index.js


/* istanbul ignore next */
gantt_src_main.install = function(Vue) {
  Vue.component(gantt_src_main.name, gantt_src_main);
};

/* harmony default export */ var gantt = (gantt_src_main);

// CONCATENATED MODULE: ./src/index.js
/*这个是组件安装入口文件,所有新添加的组件都要这里面引入*/
/*
* 步骤:
* 1.import xxx from ' xxx ' 引入组件
* 2.components添加刚引入的组件
*
* */

/*导入组件*/
//例子





/*将所有的组件统一放到 components 中*/
const components = {
    liButton: li_button,
    IrTable: table,//表格
    IrTheme: theme,//主题
    IrThemeBox: theme_box,
    IrThemeHorizontal: theme_horizontal,
    Gantt: gantt
    //liHelloWorld,
};

/*遍历将组件加入到Vue中*/
function install(Vue,opts = {}) {
    const keys = Object.keys(components);
    keys.forEach((name) => {
        const component = components[name];
        Vue.component(component.name || name, component);
    })


    // 全局配置定义element 在引入 Element Plus 时，可以传入一个包含 size 和 zIndex 属性的全局配置对象。 size 用于设置表单组件的默认尺寸，zIndex 用于设置弹出组件的层级，zIndex 的默认值为 2000。
    Vue.config.globalProperties.$ELEMENT = {
        size: opts.size || '',
        zIndex: opts.zIndex || 2000
    };

}
/* 判断是否是直接引入文件*/
if (typeof window !== 'undefined' && window.Vue) {
    install(window.Vue);
}
/* harmony default export */ var src_0 = ({
    version: '0.1.0',
    install,
    ...components,
});
// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/entry-lib.js


/* harmony default export */ var entry_lib = __webpack_exports__["default"] = (src_0);



/***/ })

/******/ });
});