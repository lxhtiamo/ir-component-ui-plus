/* eslint-disable */
import {
  addDays,
  addHours,
  addMonths,
  addWeeks,
  addYears,
  differenceInDays,
  differenceInHours,
  differenceInMonths,
  differenceInWeeks,
  differenceInYears,
  format,
  toDate,
} from 'date-fns';
import cn from 'date-fns/locale/zh-CN';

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
export class LocalData {
  constructor(dispatch, update) {
    this._dispatch = dispatch;
    this._update = update;
    this._cache = [];
  }
  init(props) {
    debugger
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
            locale: cn,
          });
        } else {
          d = format(resetD, scale.format, {
            firstWeekContainsDate: 4,
            weekStartsOn: 1,
            locale: cn,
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
export class LocalState {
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
export const diffDay = (end, start) => {
  let endTime =
    new Date(end).getTime() / 1000 - parseInt(new Date(start).getTime() / 1000);
  return parseInt(endTime / 60 / 60 / 24);
};

// 根据间隔日期计算结束日期
export const addDay = (start, duration) => {
  let d = duration * 60 * 60 * 24;
  return new Date((new Date(start).getTime() / 1000 + d) * 1000);
};

// 计算任务的期间
function getDuration(task) {
  return diffDay(task.end_date, task.start_date);
}

// 定位父类包含data-id属性的父级元素
export const locateParent = (event) => {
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
export const locateID = (event) => {
  const e = locateParent(event);
  return e ? e.getAttribute('data-id') : null;
};

// 放置链接依赖的工具函数
export const placeLink = (box, start, end) => {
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
export const normalizeColumns = (columns) => {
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
        template = (column) => format(column.start_date, 'yyyy-MM-dd');
        break;
      case 'end':
        template = (column) => format(column.end_date, 'yyyy-MM-dd');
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
export function grid(width, height, colors, borders) {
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
