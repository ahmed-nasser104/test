import { Router } from "express";
import { auth } from "../../common/middleware/auth.js";
import { successResponse } from "../../common/responce/success.responce.js";
import {
  cancelBooking,
  createBooking,
  editBooking,
  findBook,
  getAllBooks,
  searchBooking,
  sortingBooking,
} from "./bokking.service.js";
const router = Router();
router.get("/get-bookings", auth, async (req, res) => {
  const id = req.user.id;
  const books = await getAllBooks(id);
  successResponse({
    res,
    status: 200,
    message: "bookings:",
    data: books,
  });
});

router.get("/get-booking-id/:id", auth, async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  const findedBooking = await findBook(id, userId);
  successResponse({
    res,
    status: 200,
    message: "bookings:",
    data: findedBooking,
  });
});

router.post("/create-booking", auth, async (req, res) => {
  const id = req.user.id;
  const createdBook = await createBooking(id, req.body);
  successResponse({
    res,
    status: 201,
    message: "Book created successfully",
    data: createdBook,
  });
});

router.put("/edit-booking/:id", auth, async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  const editedBooking = await editBooking(id, userId, req.body);
  successResponse({
    res,
    status: 200,
    message: "Book Edited successfully",
    data: editedBooking,
  });
});

router.delete("/cancel-booking/:id", auth, async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  const cancelledBooking = await cancelBooking(id, userId);
  successResponse({
    res,
    status: 200,
    message: "Book cancelled successfully",
    data: cancelledBooking,
  });
});
// BONUS
router.get("/bookings-search", async (req, res) => {
  const { search } = req.query;
  const searched = await searchBooking(search);
  successResponse({
    res,
    status: 200,
    message: "Bookings found",
    data: searched,
  });
});

router.get("/bookings-sort", async (req, res) => {
  const { order } = req.query;
  const sorted = await sortingBooking(order);
  successResponse({
    res,
    status: 200,
    message: "Bookings found",
    data: sorted,
  });
});
export default router;
