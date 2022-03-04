/* eslint-disable */

import Gantt from './components/Gantt.vue';
export default Gantt;

import GanttButton from './wx/Button.vue';
import Calendar from './wx/Calendar.vue';
import Counter from './wx/Counter.vue';
import Datepicker from './wx/Datepicker.vue';
import GanttSelect from './wx/Select.vue';
import Slider from './wx/Slider.vue';
import GanttText from './wx/Text.vue';
import GanttTextarea from './wx/Textarea.vue';
import Tooltip from './wx/Tooltip.vue';

import MaterialTheme from './wx/MaterialTheme.vue';
import DefaultTheme from './wx/DefaultTheme.vue';

import RULocale from './wx/RULocale';
import ENLocale from './wx/ENLocale';
import CNLocale from './wx/CNLocale';

import ru from './locales/ru';
import en from './locales/en';
import cn from './locales/cn';

const wx = {
  GanttButton,
  Calendar,
  Counter,
  Datepicker,
  GanttSelect,
  Slider,
  GanttText,
  GanttTextarea,
  Tooltip,

  MaterialTheme,
  DefaultTheme,

  RULocale,
  ENLocale,
  CNLocale,
};

const locales = { ru, en, cn };

export { Gantt, wx, MaterialTheme, DefaultTheme, locales };
