import { ChevronIcon } from './ui/ChevronIcon'
import { ChevronUpDownIcon } from './ui/ChevronUpDownIcon'
import { CloseIcon } from './ui/CloseIcon'
import { CopyPastIcon } from './ui/CopyPastIcon'
import { SkillIcon } from './ui/SkillIcon'

export const Icon = {
  Chevron: ChevronIcon,
  ChevronUpDown: ChevronUpDownIcon,
  Close: CloseIcon,
  CopyPast: CopyPastIcon,
  Skill: SkillIcon,
} as const

export type IconType = keyof typeof Icon

export { IconWrapper } from './IconWrapper'
export { YeahubTextLogo } from './logo/YeahubTextLogo'

export { FigmaIcon } from './social/FigmaIcon'
export { GitHubIcon } from './social/GitHubIcon'
export { TelegramIcon } from './social/TelegramIcon'
export { TikTokIcon } from './social/TikTokIcon'
export { YoutubeIcon } from './social/YoutubeIcon'

// Пример динамического использования

// const menu: MenuItem[] = [
//   { label: 'Close', iconName: 'Close' },
//   { label: 'Skill', iconName: 'Skill' }
// ]

// {menu.map(item => {
//   // Dynamically grab the component from the registry
//   const IconComponent = Icon[item.iconName]
