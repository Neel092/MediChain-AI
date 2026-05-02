import express from 'express';
import { getPatients, getPatientById, getPatientVitals, getPatientTreatments, getPatientTimeline } from '../controllers/patientController.js';

const router = express.Router();

router.get('/', getPatients);
router.get('/:id', getPatientById);
router.get('/:id/vitals', getPatientVitals);
router.get('/:id/treatments', getPatientTreatments);
router.get('/:id/timeline', getPatientTimeline);

export default router;
