<script lang="ts">
import type { Component } from 'vue'
// Набір Solar, як у CRM: bold-duotone — змістовні іконки, linear — службові. Нова іконка — імпорт і рядок у мапі.
import AddCircleBoldDuotone from '~icons/solar/add-circle-bold-duotone'
import AltArrowDownLinear from '~icons/solar/alt-arrow-down-linear'
import AltArrowLeftLinear from '~icons/solar/alt-arrow-left-linear'
import AltArrowRightLinear from '~icons/solar/alt-arrow-right-linear'
import AltArrowUpLinear from '~icons/solar/alt-arrow-up-linear'
import ArmchairBoldDuotone from '~icons/solar/armchair-bold-duotone'
import ArrowRightLinear from '~icons/solar/arrow-right-linear'
import BoxBoldDuotone from '~icons/solar/box-bold-duotone'
import Buildings2BoldDuotone from '~icons/solar/buildings-2-bold-duotone'
import CameraBoldDuotone from '~icons/solar/camera-bold-duotone'
import Chart2BoldDuotone from '~icons/solar/chart-2-bold-duotone'
import ChatRoundDotsBoldDuotone from '~icons/solar/chat-round-dots-bold-duotone'
import CheckCircleBoldDuotone from '~icons/solar/check-circle-bold-duotone'
import CheckLinear from '~icons/solar/check-linear'
import ClockCircleBoldDuotone from '~icons/solar/clock-circle-bold-duotone'
import CloseCircleLinear from '~icons/solar/close-circle-linear'
import DangerCircleBoldDuotone from '~icons/solar/danger-circle-bold-duotone'
import DeliveryBoldDuotone from '~icons/solar/delivery-bold-duotone'
import EyeBoldDuotone from '~icons/solar/eye-bold-duotone'
import EyeClosedBoldDuotone from '~icons/solar/eye-closed-bold-duotone'
import GalleryBoldDuotone from '~icons/solar/gallery-bold-duotone'
import HamburgerMenuLinear from '~icons/solar/hamburger-menu-linear'
import Home2BoldDuotone from '~icons/solar/home-2-bold-duotone'
import InboxBoldDuotone from '~icons/solar/inbox-bold-duotone'
import LayersBoldDuotone from '~icons/solar/layers-bold-duotone'
import LetterBoldDuotone from '~icons/solar/letter-bold-duotone'
import Logout2BoldDuotone from '~icons/solar/logout-2-bold-duotone'
import MagicStick3BoldDuotone from '~icons/solar/magic-stick-3-bold-duotone'
import MagniferLinear from '~icons/solar/magnifer-linear'
import MagniferZoomInLinear from '~icons/solar/magnifer-zoom-in-linear'
import MapPointBoldDuotone from '~icons/solar/map-point-bold-duotone'
import MoonBoldDuotone from '~icons/solar/moon-bold-duotone'
import PaletteBoldDuotone from '~icons/solar/palette-bold-duotone'
import PenNewSquareBoldDuotone from '~icons/solar/pen-new-square-bold-duotone'
import PhoneBoldDuotone from '~icons/solar/phone-bold-duotone'
import SettingsBoldDuotone from '~icons/solar/settings-bold-duotone'
import ShareBoldDuotone from '~icons/solar/share-bold-duotone'
import ShieldCheckBoldDuotone from '~icons/solar/shield-check-bold-duotone'
import SledgehammerBoldDuotone from '~icons/solar/sledgehammer-bold-duotone'
import SquareArrowRightUpLinear from '~icons/solar/square-arrow-right-up-linear'
import StarBoldDuotone from '~icons/solar/star-bold-duotone'
import SunBoldDuotone from '~icons/solar/sun-bold-duotone'
import TrashBinTrashBoldDuotone from '~icons/solar/trash-bin-trash-bold-duotone'
import Tuning2BoldDuotone from '~icons/solar/tuning-2-bold-duotone'
import UploadMinimalisticBoldDuotone from '~icons/solar/upload-minimalistic-bold-duotone'
import WidgetBoldDuotone from '~icons/solar/widget-bold-duotone'

const ICONS: Record<string, Component> = {
  'adjustments-horizontal': Tuning2BoldDuotone,
  'arrow-right': ArrowRightLinear,
  'arrow-right-on-rectangle': Logout2BoldDuotone,
  'arrow-top-right-on-square': SquareArrowRightUpLinear,
  'arrow-up': AltArrowUpLinear,
  'bars-3': HamburgerMenuLinear,
  'building': Buildings2BoldDuotone,
  'camera': CameraBoldDuotone,
  'chart-bar': Chart2BoldDuotone,
  'chat': ChatRoundDotsBoldDuotone,
  'check': CheckLinear,
  'check-circle': CheckCircleBoldDuotone,
  'chevron-down': AltArrowDownLinear,
  'chevron-left': AltArrowLeftLinear,
  'chevron-right': AltArrowRightLinear,
  'chevron-up': AltArrowUpLinear,
  'clock': ClockCircleBoldDuotone,
  'close': CloseCircleLinear,
  'cog-6-tooth': SettingsBoldDuotone,
  'cube': BoxBoldDuotone,
  'edit': PenNewSquareBoldDuotone,
  'email': LetterBoldDuotone,
  'envelope': LetterBoldDuotone,
  'exclamation-circle': DangerCircleBoldDuotone,
  'eye': EyeBoldDuotone,
  'eye-slash': EyeClosedBoldDuotone,
  'home': Home2BoldDuotone,
  'home-modern': ArmchairBoldDuotone,
  'inbox': InboxBoldDuotone,
  'image': GalleryBoldDuotone,
  'location': MapPointBoldDuotone,
  'magnifying-glass': MagniferLinear,
  'magnifying-glass-plus': MagniferZoomInLinear,
  'map-pin': MapPointBoldDuotone,
  'moon': MoonBoldDuotone,
  'palette': PaletteBoldDuotone,
  'pencil': PenNewSquareBoldDuotone,
  'pencil-square': PenNewSquareBoldDuotone,
  'phone': PhoneBoldDuotone,
  'photo': GalleryBoldDuotone,
  'plus': AddCircleBoldDuotone,
  'rectangle-group': WidgetBoldDuotone,
  'share': ShareBoldDuotone,
  'shield-check': ShieldCheckBoldDuotone,
  'sparkles': MagicStick3BoldDuotone,
  'star': StarBoldDuotone,
  'sun': SunBoldDuotone,
  'trash': TrashBinTrashBoldDuotone,
  'truck': DeliveryBoldDuotone,
  'upload': UploadMinimalisticBoldDuotone,
  'view-columns': LayersBoldDuotone,
  'wrench-screwdriver': SledgehammerBoldDuotone,
  'x-mark': CloseCircleLinear,
}
</script>

<script setup lang="ts">
interface Props {
  name: string
  /** inherit — розмір задає CSS батьківського компонента */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'inherit'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const sizeMap: Record<string, string> = {
  xs: '12px',
  sm: '16px',
  md: '20px',
  lg: '24px',
  xl: '32px',
}

// --icon-scale задається в layout адмінки; на публічному сайті = 1
const iconStyle = computed(() => {
  if (props.size === 'inherit') return { display: 'block' }
  const size = `calc(${sizeMap[props.size]} * var(--icon-scale, 1))`
  return { width: size, height: size, minWidth: size, minHeight: size, display: 'block' }
})
</script>

<template>
  <component :is="ICONS[props.name]" v-if="ICONS[props.name]" :style="iconStyle" aria-hidden="true" />
</template>
