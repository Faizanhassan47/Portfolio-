export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  overview: string;
  challenge: string;
  approach: string;
  highlight: string;
  technologies: string[];
  features: string[];
  metrics: { label: string; value: string }[];
  architecture: {
    frontend: string[];
    backend: string[];
    database: string[];
    integrations: string[];
  };
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
  results: string;
  color: string;
}

export const projects: Project[] = [
  {
    id: "dome-app",
    slug: "dome-enterprise-platform",
    number: "01",
    title: "DOME App — Enterprise Mobile Platform",
    category: "Enterprise Mobile Platform / Security & BI",
    year: "Mar 2026 – Jul 2026",
    role: "Lead Mobile & Systems Developer",
    tagline: "Permission-aware enterprise mobile platform with biometric ACL navigation and Cloudflare Turnstile protection.",
    description:
      "A permission-aware enterprise management mobile platform offering employee self-service, real-time HR operations, CRM leads, supply chain tracking, and institutional reporting.",
    overview:
      "Built a secure enterprise management mobile platform engineered for multi-tier corporate operations. The application unifies employee self-service, dynamic HR approvals, CRM pipeline leads, supply chain logistics, and executive analytics into a seamless mobile interface protected by biometric authentication and Cloudflare Turnstile verification.",
    challenge:
      "Enforcing strict Access Control List (ACL) route protection and token rotation on mobile while maintaining sub-second query speeds with TanStack Query and managing dynamic Over-The-Air (OTA) runtime updates.",
    approach:
      "Implemented ACL-driven navigation and hardware-backed biometric authentication using Expo SecureStore and Cloudflare Turnstile. Integrated real-time push notifications, custom interactive chart engines, loading states, and dynamic EAS Over-The-Air (OTA) updates.",
    highlight: "ACL-driven biometric route security, real-time HR & CRM operations, and zero-downtime OTA update delivery.",
    technologies: ["React Native", "Expo", "TypeScript", "TanStack Query", "SecureStore", "Cloudflare Turnstile", "EAS Updates", "REST APIs"],
    features: [
      "Permission-aware role-based navigation with granular ACL routes",
      "Hardware biometrics (FaceID/Fingerprint) integration with Expo SecureStore",
      "Cloudflare Turnstile security gateway preventing automated bot requests",
      "Real-time push notifications for urgent multi-department approvals",
      "Interactive data visualizations and institutional reporting dashboards",
      "Dynamic Over-The-Air (OTA) updates via EAS for immediate feature releases"
    ],
    metrics: [
      { label: "Security Layer", value: "Biometric & Turnstile" },
      { label: "State Sync", value: "TanStack Query" },
      { label: "Updates", value: "EAS Dynamic OTA" },
      { label: "Access Level", value: "Multi-Role ACL" }
    ],
    architecture: {
      frontend: ["React Native", "Expo SDK", "TypeScript", "React Navigation"],
      backend: ["Node.js / Express API Gateway", "JWT Token Rotation", "RESTful Endpoints"],
      database: ["Expo SecureStore", "AsyncStorage", "MongoDB Central Store"],
      integrations: ["Cloudflare Turnstile API", "Firebase Cloud Messaging", "EAS Updates"]
    },
    codeSnippet: {
      language: "typescript",
      filename: "src/security/aclRouteGuard.ts",
      code: `// Biometric & ACL Route Guard with SecureStore
import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

export async function verifyEnterpriseAccess(requiredRole: string): Promise<boolean> {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  const isEnrolled = await LocalAuthentication.isEnrolledAsync();

  if (hasHardware && isEnrolled) {
    const authResult = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Verify Identity for Enterprise Portal Access',
      fallbackLabel: 'Enter PIN'
    });
    if (!authResult.success) return false;
  }

  const token = await SecureStore.getItemAsync('enterprise_jwt_token');
  const userRoles = JSON.parse((await SecureStore.getItemAsync('user_roles')) || '[]');
  
  return Boolean(token && userRoles.includes(requiredRole));
}`
    },
    results:
      "Successfully delivered an enterprise-grade mobile application that eliminated manual HR paperwork, expedited executive approval cycles, and safeguarded corporate CRM data.",
    color: "#C7FF35"
  },
  {
    id: "matrix-ios",
    slug: "matrix-field-service-platform",
    number: "02",
    title: "Matrix-iOS — Field Service Platform",
    category: "Mobile Field Service / IoT & Real-Time Telemetry",
    year: "Recent",
    role: "Mobile Systems Engineer",
    tagline: "Dual iOS/Android field-service platform connecting clients, field technicians, sales, and support with role-based routing.",
    description:
      "A dual iOS/Android field-service platform connecting clients, field technicians, sales, and support teams with real-time Socket.IO chat, background GPS tracking, and QR equipment validation.",
    overview:
      "Matrix-iOS is a high-concurrency field dispatch and service coordination platform built with React Native and Expo 56. It empowers on-site technicians and dispatch managers to coordinate work orders, verify equipment via Vision Camera QR scans, record geotagged job completions, and maintain live communication through Socket.IO real-time channels.",
    challenge:
      "Maintaining battery-efficient continuous background geolocation tracking and offline attendance fallback mechanisms when field technicians operate in remote low-coverage zones.",
    approach:
      "Engineered continuous background location tracking, GPS-based completion validation, offline attendance fallback via SMS dispatch, single-device session control, and dynamic QR equipment validation using Vision Camera. Integrated Socket.IO for multi-user chat and live typing indicators.",
    highlight: "Continuous background GPS tracking, dynamic QR equipment validation, and Socket.IO live communication.",
    technologies: ["React Native", "Expo 56", "TypeScript", "Firebase", "Socket.IO", "Vision Camera", "Background Fetch"],
    features: [
      "Continuous background location tracking with battery-optimized geofencing",
      "Dynamic QR code equipment validation powered by Vision Camera",
      "Socket.IO real-time multi-user chat, typing indicators, and complaint escalation",
      "Offline attendance fallback mechanism with automated SMS synchronization",
      "Single-device session enforcement preventing concurrent unauthorized logins",
      "Automated Firebase push notification dispatch for urgent ticket assignments"
    ],
    metrics: [
      { label: "Platform", value: "Dual iOS & Android" },
      { label: "Expo Engine", value: "Expo SDK 56" },
      { label: "Real-Time Sync", value: "Socket.IO & Firebase" },
      { label: "Telemetry", value: "Continuous Background GPS" }
    ],
    architecture: {
      frontend: ["React Native", "Expo 56", "Vision Camera", "Reanimated 3"],
      backend: ["Node.js API", "Socket.IO Cluster Server", "Firebase Admin SDK"],
      database: ["AsyncStorage / SQLite", "MongoDB Time-Series"],
      integrations: ["Google Geocoding & GPS API", "SMS Gateway Fallback", "Push Services"]
    },
    codeSnippet: {
      language: "typescript",
      filename: "src/telemetry/backgroundTracker.ts",
      code: `// Background GPS Telemetry Service
import * as TaskManager from 'expo-task-manager';
import * as Location from 'expo-location';

const LOCATION_TRACK_TASK = 'FIELD_ENGINEER_GPS_TASK';

TaskManager.defineTask(LOCATION_TRACK_TASK, async ({ data, error }) => {
  if (error) {
    console.error('Background GPS Error:', error.message);
    return;
  }
  if (data) {
    const { locations } = data as { locations: Location.LocationObject[] };
    const [latestLocation] = locations;
    await syncTelemetryCoordinates({
      latitude: latestLocation.coords.latitude,
      longitude: latestLocation.coords.longitude,
      accuracy: latestLocation.coords.accuracy,
      timestamp: latestLocation.timestamp
    });
  }
});`
    },
    results:
      "Equipped field technicians and headquarters dispatch teams with pinpoint GPS verification, eliminated unverified service calls, and accelerated response times on emergency field repairs.",
    color: "#6C8CFF"
  },
  {
    id: "ayat-steem",
    slug: "ayat-steem-islamic-companion",
    number: "03",
    title: "Ayat Steem — Open-Source Islamic Companion App",
    category: "Mobile Application / AI & Sensor Integration",
    year: "Feb 2026 – Apr 2026",
    role: "Lead Open-Source Mobile Developer",
    tagline: "Open-source Islamic platform featuring Quran reading by Surah/Juz/Ruku, GPS Qibla compass, and Google Gemini AI assistant.",
    description:
      "An open-source Islamic companion app with Surah/Juz/Ruku scripture reading, ayah audio playback, multi-language translations, GPS Qibla compass, digital Tasbeeh with tactile vibration feedback, and Google Gemini AI.",
    overview:
      "Ayat Steem was created as a modern, distraction-free spiritual companion built on React Native and Expo SDK 54. It integrates crisp scripture typography, ayah-by-ayah audio playback, dynamic prayer calculation algorithms based on geographic coordinates, a magnetic Qibla compass, and Google Gemini AI as a multilingual educational assistant for Islamic history studies.",
    challenge:
      "Delivering high-precision prayer time astronomical calculations and smooth 60 FPS magnetometer compass orientation while managing offline audio streaming and multithreaded AI responses.",
    approach:
      "Built with TanStack Query for efficient audio and translation caching. Integrated native device sensors (Magnetometer, Accelerometer, Haptics) for the Qibla compass and digital Tasbeeh. Embedded Google Gemini API for context-aware educational queries.",
    highlight: "Open-source architecture combining hardware sensors (GPS Qibla, Haptic Tasbeeh) with Google Gemini AI.",
    technologies: ["React Native", "Expo SDK 54", "TypeScript", "TanStack Query", "Google Gemini AI", "Audio API", "Device Sensors"],
    features: [
      "Quran scripture navigation structured by Surah, Juz, and Ruku",
      "Seamless Ayah-level audio playback with multiple international reciters",
      "Hardware sensor GPS-based Qibla compass and astronomical prayer calculators",
      "Digital Tasbeeh counter with custom tactile vibration feedback patterns",
      "Google Gemini AI integration serving as a multilingual historical research assistant",
      "Automatic system-level light and dark theme adaptation"
    ],
    metrics: [
      { label: "Framework", value: "Expo SDK 54" },
      { label: "AI Core", value: "Google Gemini AI" },
      { label: "Sensors", value: "GPS + Magnetometer" },
      { label: "Open Source", value: "Public Repository" }
    ],
    architecture: {
      frontend: ["React Native", "Expo Sensors", "TanStack Query", "Expo AV Audio"],
      backend: ["Google Gemini Generative AI API", "Aladhan Prayer Times API"],
      database: ["SQLite Local Quran Database", "AsyncStorage User Bookmarks"],
      integrations: ["Device Haptics API", "Device Magnetometer", "Audio Streaming Engine"]
    },
    codeSnippet: {
      language: "typescript",
      filename: "src/services/geminiAssistant.ts",
      code: `// Google Gemini AI Assistant Integration for Islamic Studies
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.EXPO_PUBLIC_GEMINI_API_KEY!);

export async function askIslamicAssistant(query: string, language: string = 'en'): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = \`As a respectful educational assistant, provide an authentic, context-rich response in \${language} for: \${query}\`;
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}`
    },
    results:
      "Published as a respected open-source tool with seamless hardware integration, responsive audio streaming, and an intelligent AI study assistant.",
    color: "#C7FF35"
  },
  {
    id: "citi-books",
    slug: "citi-books-full-stack-platform",
    number: "04",
    title: "Citi Books — Full-Stack Business Operations Platform",
    category: "Full-Stack Web & Mobile / E-Commerce Operations",
    year: "Jan 2026 – Mar 2026",
    role: "Full-Stack Web & Mobile Architect",
    tagline: "End-to-end business management platform with React web dashboard, Expo field app, and RESTful Node.js backend.",
    description:
      "An end-to-end management platform consisting of a React web dashboard for owners, an Expo mobile app for field teams, Cloudinary bill tracking, and a RESTful Node.js/MongoDB API.",
    overview:
      "Citi Books is a comprehensive business management and order execution platform designed for publishers and commercial retailers. It connects a high-speed React administrative dashboard with an Expo mobile application for field representatives, incorporating GPS attendance cross-verification, Kanban fulfillment workflows, Cloudinary invoice scanning, and bilingual (English/Urdu) localization.",
    challenge:
      "Synchronizing inventory low-stock alerts, offline sales order queues, and bill image compression across web and mobile surfaces without database lockups during high-volume sales seasons.",
    approach:
      "Built a custom geolocation bridge service using React Native WebViews to cross-verify employee attendance and live GPS check-ins. Architected Kanban task workflows, Cloudinary bill tracking, inventory low-stock alerts, offline action queuing, and bilingual support (English/Urdu).",
    highlight: "React web admin + Expo mobile app + Geolocation bridge + Kanban task fulfillment + Cloudinary billing.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Expo", "Cloudinary", "REST APIs", "Zustand"],
    features: [
      "React web dashboard with real-time sales reporting and inventory analytics",
      "Expo mobile companion app for field sales representatives and store deliveries",
      "Custom geolocation bridge in React Native WebViews for GPS attendance verification",
      "Kanban-style task and order dispatch management workflows",
      "Cloudinary invoice scanning and automated bill receipt attachment",
      "Multi-language localization supporting English and Urdu"
    ],
    metrics: [
      { label: "Ecosystem", value: "Web + Mobile + API" },
      { label: "Backend", value: "Node.js & MongoDB" },
      { label: "Media Engine", value: "Cloudinary CDN" },
      { label: "Localization", value: "English & Urdu" }
    ],
    architecture: {
      frontend: ["React 18 Dashboard", "Expo Mobile App", "Tailwind CSS", "Zustand"],
      backend: ["Node.js", "Express.js REST Gateway", "Mongoose ORM"],
      database: ["MongoDB Atlas", "Redis Session Store"],
      integrations: ["Cloudinary Image Upload API", "Geolocation Bridge", "SendGrid Mailer"]
    },
    codeSnippet: {
      language: "javascript",
      filename: "controllers/inventoryController.js",
      code: `// Low-Stock Threshold Alert & Order Processing Engine
exports.processBulkOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { items, customerId, storeLocation } = req.body;
    for (const item of items) {
      const book = await Book.findById(item.bookId).session(session);
      if (book.stockQuantity < item.quantity) {
        throw new Error(\`Insufficient stock for \${book.title}. Available: \${book.stockQuantity}\`);
      }
      book.stockQuantity -= item.quantity;
      if (book.stockQuantity <= book.lowStockThreshold) {
        await triggerLowStockAlert(book, storeLocation);
      }
      await book.save();
    }
    await session.commitTransaction();
    res.json({ success: true, message: 'Order processed successfully.' });
  } catch (err) {
    await session.abortTransaction();
    res.status(400).json({ success: false, error: err.message });
  } finally {
    session.endSession();
  }
};`
    },
    results:
      "Streamlined multi-store inventory audits, eliminated inventory stockouts, and provided owners with live revenue telemetry across all retail and field distribution points.",
    color: "#6C8CFF"
  },
  {
    id: "dome-attendance",
    slug: "dome-smart-attendance-workforce-engine",
    number: "05",
    title: "DOME — Smart Attendance & Workforce Engine",
    category: "Mobile Workforce / RESTful API",
    year: "Apr 2026",
    role: "Mobile App Engineer",
    tagline: "Lightweight workforce management application focused on real-time employee attendance verification and roster tracking.",
    description:
      "A lightweight workforce management application focused on real-time employee attendance verification, roster tracking, and lightweight backend data parsing.",
    overview:
      "Engineered as a high-speed employee attendance and shift roster verification application. It provides instantaneous check-in capabilities, shift scheduling calendars, leave balance queries, and optimized data sync with corporate workforce management servers.",
    challenge:
      "Ensuring immediate response times on budget Android hardware while handling rapid network switches and intermittent connectivity.",
    approach:
      "Constructed a lean React Native and Expo client utilizing optimistic UI updates, lightweight payload serialization, and RESTful API endpoints.",
    highlight: "Ultra-fast employee attendance verification and lightweight roster synchronization.",
    technologies: ["React Native", "Expo", "TypeScript", "RESTful API", "AsyncStorage"],
    features: [
      "Instantaneous shift clock-in and clock-out with timestamp verification",
      "Interactive weekly/monthly shift roster and duty schedule view",
      "Leave balance ledger and one-tap request submissions",
      "Optimized payload serialization for fast syncing over 3G/4G networks"
    ],
    metrics: [
      { label: "Client Engine", value: "React Native / Expo" },
      { label: "Sync Latency", value: "< 250ms" },
      { label: "Payload Optimization", value: "Lean JSON" },
      { label: "Target Platform", value: "iOS & Android" }
    ],
    architecture: {
      frontend: ["React Native", "Expo SDK", "TypeScript"],
      backend: ["Node.js / Express RESTful Services"],
      database: ["AsyncStorage Local Cache", "MongoDB"],
      integrations: ["Push Notification Gateway", "Time-Clock Sync"]
    },
    codeSnippet: {
      language: "typescript",
      filename: "src/hooks/useAttendanceSync.ts",
      code: `// Fast Attendance Sync with Optimistic UI State
export function useAttendanceClockIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { employeeId: string; shiftId: string }) => {
      const { data } = await apiClient.post('/attendance/clock-in', {
        ...payload,
        timestamp: new Date().toISOString()
      });
      return data;
    },
    onMutate: async (newRecord) => {
      await queryClient.cancelQueries({ queryKey: ['attendanceHistory'] });
      const previousState = queryClient.getQueryData(['attendanceHistory']);
      queryClient.setQueryData(['attendanceHistory'], (old: any) => [
        { ...newRecord, status: 'RECORDED', pendingSync: false },
        ...(old || [])
      ]);
      return { previousState };
    }
  });
}`
    },
    results:
      "Provided an effortless, reliable daily check-in utility for frontline staff, ensuring 100% attendance audit records with minimal data bandwidth.",
    color: "#C7FF35"
  },
  {
    id: "ar-hardware",
    slug: "augmented-reality-hardware-visualization",
    number: "06",
    title: "Augmented Reality Hardware Visualization (FYP)",
    category: "Augmented Reality / 3D Simulation & Systems",
    year: "Academic FYP",
    role: "Lead AR & Unity Developer",
    tagline: "Interactive 3D virtual computer lab visualizing hardware components (CPU, GPU, RAM, Motherboard) in augmented space.",
    description:
      "An interactive 3D virtual computer lab visualizing hardware components in augmented space using Unity 3D, C#, ARKit, ARCore, and Blender 3D models to enhance computer science education.",
    overview:
      "Developed as an academic Final Year Project (FYP) at HITEC University. The project creates an interactive virtual computer laboratory where students can inspect, dismantle, and assemble internal computer hardware components (CPU socket, GPU PCIe rails, RAM slots, heat pipes) in real-time 3D augmented space.",
    challenge:
      "Achieving stable 60 FPS spatial plane tracking and realistic physically-based rendering (PBR) shaders on mobile devices with accurate component snapping collision detection.",
    approach:
      "Modeled precise hardware geometries in Blender 3D. Programmed custom interaction scripts, assembly constraints, and explanatory pedagogical modules in C# within Unity 3D utilizing ARKit and ARCore spatial anchors.",
    highlight: "Interactive AR virtual laboratory enabling hands-on computer architecture education without physical hardware risks.",
    technologies: ["Unity 3D", "C#", "ARKit / ARCore", "Blender 3D", "Mobile AR Engine"],
    features: [
      "Spatial plane detection and real-time physical scale hardware placement",
      "Interactive 3D dismantling and assembly of CPU, GPU, RAM, and Motherboards",
      "Exploded-view hardware inspection with interactive technical specs callouts",
      "Assembly validation engine verifying correct component installation sequence",
      "Optimized PBR materials delivering realistic circuit board textures at 60 FPS"
    ],
    metrics: [
      { label: "Engine", value: "Unity 3D / C#" },
      { label: "AR Framework", value: "ARKit & ARCore" },
      { label: "3D Assets", value: "Custom Blender PBR" },
      { label: "Framerate", value: "Stable 60 FPS" }
    ],
    architecture: {
      frontend: ["Unity 3D Engine", "AR Foundation Framework", "C# UI System"],
      backend: ["Local On-Device Physics & Spatial Tracking Engine"],
      database: ["Hardware Specification XML Metadata Store"],
      integrations: ["ARKit Spatial Mapping", "ARCore Plane Tracking"]
    },
    codeSnippet: {
      language: "csharp",
      filename: "Scripts/ARComponentSnapping.cs",
      code: `// AR Component Proximity Snap & Assembly Logic
using UnityEngine;
using UnityEngine.XR.ARFoundation;

public class ARComponentSnapping : MonoBehaviour {
    [SerializeField] private Transform targetSocket;
    [SerializeField] private float snapThreshold = 0.05f; // 5cm proximity
    private bool isInstalled = false;

    void Update() {
        if (isInstalled) return;

        float distance = Vector3.Distance(transform.position, targetSocket.position);
        if (distance <= snapThreshold) {
            SnapToSocket();
        }
    }

    private void SnapToSocket() {
        transform.position = targetSocket.position;
        transform.rotation = targetSocket.rotation;
        isInstalled = true;
        HardwareAudioManager.Instance.PlayClickFeedback();
        HardwareSpecUI.Instance.DisplayComponentDetails(gameObject.name);
    }
}`
    },
    results:
      "Awarded top evaluation marks for practical innovation in computer architecture education, demonstrating advanced spatial computing and 3D simulation capability.",
    color: "#6C8CFF"
  }
];
