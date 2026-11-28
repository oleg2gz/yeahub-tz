export const TEST_ERRORS = [
  {
    id: 1,
    link: '/tests/error-test-loader',
    title: 'Ошибка в Loader (DEV)',
    desc: 'Показывает детали ошибки только в dev-режиме.',
  },
  {
    id: 2,
    link: '/tests/error-test-loader-prod',
    title: 'Ошибка в Loader (PROD Debug)',
    desc: 'Всегда показывает детали ошибки, даже в production.',
  },
  {
    id: 3,
    link: '/tests/error-test-component',
    title: 'Ошибка в Компоненте (DEV)',
    desc: 'Показывает детали ошибки только в dev-режиме.',
  },
  {
    id: 4,
    link: '/tests/error-test-component-prod',
    title: 'Ошибка в Компоненте (PROD Debug)',
    desc: 'Всегда показывает детали ошибки, даже в production.',
  },
  {
    id: 5,
    link: '/questions/999999',
    title: 'Несуществующий вопрос (404)',
    desc: 'Симулирует запрос к ID вопроса, которого нет в базе.',
  },
]
