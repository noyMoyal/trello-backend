import { ObjectId } from 'mongodb'

import { logger } from '../../services/logger.service.js'
import { dbService } from '../../services/db.service.js'

export const boardService = {
  query,
  getById,
  add,
  update,
  remove,
}

async function query() {
  try {
    const collection = await dbService.getCollection('board')
    const boards = await collection.find({}).toArray()
    return boards
  } catch (err) {
    logger.error('cannot find boards', err)
    throw err
  }
}

async function getById(boardId) {
  try {
    const criteria = { _id: ObjectId.createFromHexString(boardId) }
    const collection = await dbService.getCollection('board')
    const board = await collection.findOne(criteria)
    return board
  } catch (err) {
    logger.error(`while finding board ${boardId}`, err)
    throw err
  }
}

async function remove(boardId) {
  try {
    const criteria = { _id: ObjectId.createFromHexString(boardId) }
    const collection = await dbService.getCollection('board')
    await collection.deleteOne(criteria)
    return boardId
  } catch (err) {
    logger.error(`cannot remove board ${boardId}`, err)
    throw err
  }
}

async function add(board) {
  try {
    const { _id, ...boardToAdd } = board
    const collection = await dbService.getCollection('board')
    await collection.insertOne(boardToAdd)
    return boardToAdd
  } catch (err) {
    logger.error('cannot insert board', err)
    throw err
  }
}

async function update(board) {
  try {
    const { _id, ...boardToSave } = board
    const criteria = { _id: ObjectId.createFromHexString(_id) }
    const collection = await dbService.getCollection('board')
    await collection.updateOne(criteria, { $set: boardToSave })
    return board
  } catch (err) {
    logger.error(`cannot update board ${board._id}`, err)
    throw err
  }
}
