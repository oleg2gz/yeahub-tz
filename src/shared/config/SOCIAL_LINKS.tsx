import {
  FigmaIcon,
  GitHubIcon,
  IconWrapper,
  TelegramIcon,
  TikTokIcon,
  YoutubeIcon,
} from '@/shared/assets'

export const SOCIAL_LINKS = [
  {
    id: 1,
    link: 'https://www.figma.com/community/file/1438482355619792777/yeahub-public',
    'aria-label': 'Figma Откроется в новой вкладке',
    icon: (
      <IconWrapper>
        <FigmaIcon size={32} color="#fff" />
      </IconWrapper>
    ),
  },
  {
    id: 2,
    link: 'https://github.com/YeaHubTeam/yeahub-platform',
    'aria-label': 'GitHub Откроется в новой вкладке',
    icon: (
      <IconWrapper>
        <GitHubIcon size={32} color="#fff" />
      </IconWrapper>
    ),
  },
  {
    id: 3,
    link: 'https://www.youtube.com/@yeahub',
    'aria-label': 'Youtube Откроется в новой вкладке',
    icon: (
      <IconWrapper>
        <YoutubeIcon size={32} color="#fff" />
      </IconWrapper>
    ),
  },
  {
    id: 4,
    link: 'https://www.tiktok.com/@yeahub%5C_it',
    'aria-label': 'TikTok Откроется в новой вкладке',
    icon: (
      <IconWrapper>
        <TikTokIcon size={32} color="#fff" />
      </IconWrapper>
    ),
  },
  {
    id: 5,
    link: 'https://t.me/yeahub',
    'aria-label': 'Telegram Откроется в новой вкладке',
    icon: (
      <IconWrapper>
        <TelegramIcon size={32} color="#fff" />
      </IconWrapper>
    ),
  },
]
