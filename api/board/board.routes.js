import express from 'express'

import { log } from '../../middlewares/logger.middleware.js'

import {
  getBoards,
  getBoardById,
  addBoard,
  updateBoard,
  removeBoard,
  updateTask,
} from './board.controller.js'

const router = express.Router()

router.get('/', log, getBoards)
router.get('/:id', log, getBoardById)
router.post('/', log, addBoard)
router.put('/:id', log, updateBoard)
router.put('/:id/group/:groupId/task/:taskId', log, updateTask)
router.delete('/:id', log, removeBoard)

export const boardRoutes = router
