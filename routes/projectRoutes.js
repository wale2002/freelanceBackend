// // // routes/projects.js (Updated: Added 'protect' middleware to GET '/' to enable clientChat population for authenticated users)
// // const express = require('express');
// // const { protect, roleCheck } = require('../middleware/authMiddleware');
// // const {
// //   createProject,
// //   getProjects,
// //   bidOnProject,
// //   getProjectById,
// // } = require('../controllers/projectController');

// // const router = express.Router();

// // // POST /api/projects - Protected for clients only
// // router.post('/', protect, roleCheck(['client']), createProject);

// // // GET /api/projects - Protected: Enables clientChat attachment for freelancers/clients
// // router.get('/', protect, getProjects);
// // router.get('/:id', protect, getProjectById);
// // // POST /api/projects/:projectId/bid - Protected for freelancers only
// // router.post(
// //   '/:projectId/bid',
// //   protect,
// //   roleCheck(['freelancer']),
// //   bidOnProject,
// // );

// // module.exports = router;

// // routes/projectRoutes.js (Enhanced: Added logging via middleware updates; optional ?bypassRole=true for POST testing.
// // Also added a new endpoint for importing external jobs as local projects: POST /api/projects/import-external
// // This allows saving external jobs to DB for full integration (requires ?query=...&location=... in body or query).
// // Assumes getProjects now merges by default as per previous controller update.

// const express = require('express');
// const { protect, roleCheck } = require('../middleware/authMiddleware');
// const {
//   createProject,
//   getProjects,
//   bidOnProject,
//   getProjectById,
//   importExternalJobs, // New: Add this to controllers if implementing
// } = require('../controllers/projectController');

// const router = express.Router();

// // POST /api/projects - Protected for clients; optional ?bypassRole=true for testing
// router.post(
//   '/',
//   protect,
//   (req, res, next) => {
//     if (req.query.bypassRole === 'true') {
//       console.log('Bypass: Skipping role check for POST /api/projects testing');
//       return createProject(req, res);
//     }
//     roleCheck(['client'])(req, res, next);
//   },
//   createProject,
// );

// // GET /api/projects - Protected; merges local + external by default (?localOnly=true, ?externalOnly=true)
// router.get('/', protect, getProjects);

// router.get('/:id', protect, getProjectById);

// // POST /api/projects/:projectId/bid - Protected for freelancers (external: redirects)
// router.post(
//   '/:projectId/bid',
//   protect,
//   roleCheck(['freelancer']),
//   bidOnProject,
// );

// // NEW: POST /api/projects/import-external - Protected for clients; imports one external job by search params
// // Example: POST /api/projects/import-external?query=software%20engineer&location=remote (fetches first result)
// router.get('/import-external', protect, importExternalJobs);

// module.exports = router;

// routes/projectRoutes.js (Fixed: Reordered routes—specific paths (/import-external) before dynamic /:id to avoid catch-all conflicts.
// Now /import-external won't be treated as project ID. All protected.

const express = require('express');
const { protect, roleCheck } = require('../middleware/authMiddleware');
const {
  createProject,
  getProjects,
  bidOnProject,
  getProjectById,
  importExternalJobs,
} = require('../controllers/projectController');

const router = express.Router();

// POST /api/projects - Protected for clients only
router.post('/', protect, roleCheck(['client']), createProject);

// GET /api/projects - Protected; local DB projects only (pagination, chat attachment)
router.get('/', protect, getProjects);

// FIXED: Specific route before /:id to avoid matching /import-external as ID
router.post('/import-external', protect, importExternalJobs);

// GET /api/projects/:id - Protected; single project by ID (now after specific routes)
router.get('/:id', protect, getProjectById);

// POST /api/projects/:projectId/bid - Protected for freelancers only
router.post(
  '/:projectId/bid',
  protect,
  roleCheck(['freelancer']),
  bidOnProject,
);

module.exports = router;
