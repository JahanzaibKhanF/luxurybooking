-- AlterTable: add check-in/check-out date and time fields to BookingRequest
ALTER TABLE "BookingRequest" ADD COLUMN "checkInDate"  TEXT;
ALTER TABLE "BookingRequest" ADD COLUMN "checkInTime"  TEXT;
ALTER TABLE "BookingRequest" ADD COLUMN "checkOutDate" TEXT;
ALTER TABLE "BookingRequest" ADD COLUMN "checkOutTime" TEXT;
