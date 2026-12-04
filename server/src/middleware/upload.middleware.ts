import multer from 'multer';

// In-memory storage to prevent leaving temporary unmanaged files on disk
const storage = multer.memoryStorage();

export const uploadResume = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB max file size
  },
  fileFilter: (_req, file, cb) => {
    const isPdf = file.mimetype.includes('pdf') || /\.pdf$/i.test(file.originalname);
    const isDocx = file.mimetype.includes('word') || file.mimetype.includes('officedocument') || /\.(docx|doc)$/i.test(file.originalname);
    const isText = file.mimetype.includes('text') || /\.(txt|rtf)$/i.test(file.originalname);
    const isOctetStream = file.mimetype === 'application/octet-stream' && /\.(pdf|docx|doc|txt)$/i.test(file.originalname);

    if (isPdf || isDocx || isText || isOctetStream || /\.(pdf|docx|doc|txt)$/i.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type. Please upload a PDF, DOCX, or DOC resume.'));
    }
  }
});
