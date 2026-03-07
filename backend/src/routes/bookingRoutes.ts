import { Router } from 'express';
import { createBooking, getMyBookings, getActiveTrips, updateVehicleLocation } from '../controllers/bookingController';

const router = Router();

router.post('/', createBooking);
router.get('/my', getMyBookings);
router.get('/active', getActiveTrips);
router.patch('/location', updateVehicleLocation);

export default router;
