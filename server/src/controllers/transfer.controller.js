
import * as transferService from "../services/transfer.service.js";

export async function createTransfer(req, res, next) {
  try {
    const transfer = await transferService.createTransfer(req.body, req.user);

    res.status(201).json({
      message: "Transfer created successfully.",
      transfer,
    });
  } catch (error) {
    next(error);
  }
}

export async function getTransfers(req, res, next) {
  try {
    const transfers = await transferService.getTransfers(req.user);

    res.status(200).json({
      message: "Transfers fetched successfully.",
      transfers,
    });
  } catch (error) {
    next(error);
  }
}

export async function getTransferById(req, res, next) {
  try {
    const transfer = await transferService.getTransferById(
      req.params.id,
      req.user
    );

    res.status(200).json({
      message: "Transfer fetched successfully.",
      transfer,
    });
  } catch (error) {
    next(error);
  }
}

export async function dispatchTransfer(req, res, next) {
  try {
    const transfer = await transferService.dispatchTransfer(
      req.params.id,
      req.user
    );

    return res.status(200).json({
      message: "Transfer dispatched successfully.",
      transfer,
    });
  } catch (error) {
    next(error);
  }
}

export async function receiveTransfer(req, res, next) {
  try {
    const transfer = await transferService.receiveTransfer(
      req.params.id,
      req.body,
      req.user
    );

    res.status(200).json({
      message: "Transfer received successfully.",
      transfer,
    });
  } catch (error) {
    next(error);
  }
}
