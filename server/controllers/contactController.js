import Contact from "../models/Contact.js";
import asyncHandler from "../utils/asyncHandler.js";
import { cleanText } from "../utils/clean.js";

export const createMessage = asyncHandler(async (request, response) => {
  const message = await Contact.create({
    name: cleanText(request.body.name),
    email: request.body.email.toLowerCase().trim(),
    message: cleanText(request.body.message),
  });
  response.status(201).json({ id: message._id, message: "Message received" });
});

export const listMessages = asyncHandler(async (request, response) => {
  const messages = await Contact.find().sort({ createdAt: -1 }).limit(250).lean();
  response.json({ messages });
});

export const markMessageRead = asyncHandler(async (request, response) => {
  const message = await Contact.findByIdAndUpdate(
    request.params.id,
    { isRead: true },
    { new: true, runValidators: true },
  );
  if (!message) return response.status(404).json({ message: "Message not found" });
  return response.json({ message });
});

export const deleteMessage = asyncHandler(async (request, response) => {
  const message = await Contact.findByIdAndDelete(request.params.id);
  if (!message) return response.status(404).json({ message: "Message not found" });
  return response.status(204).send();
});
