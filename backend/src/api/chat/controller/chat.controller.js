import {
  createConversationService,
  getConversationService,
} from "../service/chat.service.js";

export async function createConversationController(req, res) {
  const { question } = req.body ?? {};
  try {
    if (typeof question !== 'string' || !question.trim()) {
      return res.status(400).json({ success: false, message: 'A question is required.' });
    }
    const response = await createConversationService(question);
    res.status(201).json({
      success: true,
      data: response,
    });
  } catch (error) { throw error; }
}

export async function getConversationController(req, res) {
  try {
    const response = await getConversationService();
    res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    throw error;
  }
}
