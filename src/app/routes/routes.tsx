import { createBrowserRouter, Navigate } from 'react-router'
import { store } from '../store'
import { AppLayout } from '../layout'
import { questionApi } from '@/entities/question'
import { skillApi } from '@/entities/skill'
import { specializationApi } from '@/entities/specialization'
import {
  QuestionsPage,
  createQuestionsLoader,
  createSingleQuestionLoader,
} from '@/pages/question'
import { DevToolsPage } from '@/pages/dev-tools'
import { ErrorMessage, ErrorMessageDev, PageFallback } from '@/shared/ui'
import { errorTestLoader, ErrorTestPage } from '@/shared/tests'

export const routes = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    errorElement: <ErrorMessage />,
    HydrateFallback: PageFallback,
    children: [
      {
        errorElement: <ErrorMessage />,
        children: [
          {
            index: true,
            element: <Navigate to="/questions" replace />,
          },
          {
            path: 'questions',
            Component: QuestionsPage,
            loader: createQuestionsLoader({
              questionApi,
              skillApi,
              specializationApi,
              dispatch: store.dispatch,
            }),
          },
          {
            path: 'questions/:questionId',
            lazy: {
              Component: async () =>
                (
                  await import('@/pages/question/ui/SingleQuestionPage/SingleQuestionPage')
                ).SingleQuestionPage,
            },
            loader: createSingleQuestionLoader({
              questionApi,
              dispatch: store.dispatch,
            }),
          },
          {
            path: '*',
            element: (
              <ErrorMessage
                title="Страница не найдена"
                message="Такой страницы не существует или она была перемещена."
              />
            ),
          },
          {
            path: 'tests',
            children: [
              {
                path: '',
                Component: DevToolsPage,
              },
              {
                path: 'error-test-loader',
                loader: errorTestLoader,
              },
              {
                path: 'error-test-component',
                Component: ErrorTestPage,
              },
              {
                errorElement: <ErrorMessageDev />,
                children: [
                  {
                    path: 'error-test-loader-prod',
                    loader: errorTestLoader,
                  },
                  {
                    path: 'error-test-component-prod',
                    Component: ErrorTestPage,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
])
