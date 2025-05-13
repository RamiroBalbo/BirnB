
import express from "express"
import { Server } from "../../../server.js"
export function buildTestServer() {
  const server = new Server(express())
  return server
}