import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from "../../common/responce/error.js";
import { bookingModel } from "../../database/model/booking.model.js";

export const getAllBooks = async (id) => {
  const userBooking = await bookingModel
    .find({ userId: id })
    .populate("userId", "-createdAt -updatedAt -__v");
  if (userBooking.length > 0) {
    return userBooking;
  } else {
    return NotFoundException({
      message: "No bookings found for this user",
    });
  }
};

export const findBook = async (id, userId) => {
  const booking = await bookingModel.findById(id);

  if (!booking) {
    return NotFoundException({
      message: "Booking not found",
    });
  }

  if (booking.userId == userId) {
    return booking;
  } else {
    return ForbiddenException({
      message: "User can only access their own bookings.",
    });
  }
};

export const createBooking = async (id, data) => {
  const { bookingDate, title } = data;
  if (new Date(bookingDate) < new Date()) {
    return BadRequestException({
      message: "Booking date can't be in the past",
    });
  }
  const createdBook = await bookingModel.insertOne({
    bookingDate,
    title,
    userId: id,
  });
  if (createdBook) {
    return createdBook;
  } else {
    return BadRequestException({
      message: "Failed to create booking",
    });
  }
};

export const editBooking = async (id, userId, data) => {
  const booking = await bookingModel.findById(id);
  if (!booking) {
    return NotFoundException({
      message: "Booking not found",
    });
  }
  if (booking.status == "cancelled") {
    return BadRequestException({
      message: "Cannot update cancelled bookings.",
    });
  }
  if (booking.userId != userId) {
    return ForbiddenException({
      message: "User can only access their own bookings.",
    });
  }
  const { title, bookingDate, status } = data;
  const editedBooking = await bookingModel.updateOne(
    { _id: id, userId },
    { title, bookingDate, status },
  );
  if (editedBooking.acknowledged) {
    return editedBooking;
  } else {
    return BadRequestException({
      message: "Failed to edit booking",
    });
  }
};

export const cancelBooking = async (id, userId) => {
  const booking = await bookingModel.findById(id);
  if (!booking) {
    return NotFoundException({
      message: "Booking not found",
    });
  }
  if (booking.userId != userId) {
    return ForbiddenException({
      message: "User can only access their own bookings.",
    });
  }

  const cancelledBooking = await bookingModel.updateOne(
    { _id: id, userId },
    { status: "cancelled" },
  );
  if (cancelledBooking.acknowledged) {
    return cancelledBooking;
  } else {
    return NotFoundException({
      message: "Failed to cancel booking",
    });
  }
};

// BONUS
export const searchBooking = async (search) => {
  const searchedItems = await bookingModel.find({
    title: { $regex: `${search}`, $options: "i" },
  });
  if (searchedItems.length > 0) {
    return searchedItems;
  } else {
    return NotFoundException({
      message: "No bookings found matching that search you enteterd",
    });
  }
};

export const sortingBooking = async (order) => {
  const sortValue = order == "asc" ? 1 : -1;
  const sortedItems = await bookingModel
    .find()
    .sort({ bookingDate: sortValue });
  if (sortedItems.length > 0) {
    return sortedItems;
  } else {
    return NotFoundException({
      message: "No bookings found ",
    });
  }
};
