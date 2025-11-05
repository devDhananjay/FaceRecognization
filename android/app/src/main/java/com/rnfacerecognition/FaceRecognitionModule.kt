// package com.rnfacerecognitiontest
// import kotlinx.coroutines.tasks.await
// import android.content.Context
// import android.graphics.Bitmap
// import android.graphics.BitmapFactory
// import android.net.Uri
// import android.util.Log
// import com.facebook.react.bridge.Promise
// import com.facebook.react.bridge.ReactApplicationContext
// import com.facebook.react.bridge.ReactContextBaseJavaModule
// import com.facebook.react.bridge.ReactMethod
// import com.facebook.react.bridge.WritableNativeMap
// import com.google.mlkit.vision.common.InputImage
// import com.google.mlkit.vision.face.Face
// import com.google.mlkit.vision.face.FaceDetection
// import com.google.mlkit.vision.face.FaceDetectorOptions
// import com.google.mlkit.vision.face.FaceLandmark
// import kotlinx.coroutines.CoroutineScope
// import kotlinx.coroutines.Dispatchers
// import kotlinx.coroutines.launch

// class FaceRecognitionModule(reactContext: ReactApplicationContext) :
//     ReactContextBaseJavaModule(reactContext) {

//     private val context: Context = reactApplicationContext
//     private val faceDetector by lazy {
//         val options = FaceDetectorOptions.Builder()
//             .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
//             .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
//             .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
//             .build()
//         FaceDetection.getClient(options)
//     }

//     override fun getName(): String = "FaceRecognition"

//     @ReactMethod
//     fun detectFaces(imageUri: String, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await() // Using Tasks.await() from Play Services Tasks library

//                 val result = WritableNativeMap()
//                 result.putInt("faceCount", faces.size)
//                 promise.resolve(result)
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error", e)
//                 promise.reject("DETECT_FACES_ERROR", e.message)
//             }
//         }
//     }

//     private fun loadBitmapFromUri(uriString: String): Bitmap? = try {
//         val uri = Uri.parse(uriString)
//         val inputStream = context.contentResolver.openInputStream(uri)
//         BitmapFactory.decodeStream(inputStream).also { inputStream?.close() }
//     } catch (e: Exception) {
//         Log.e("FaceRecognition", e.message ?: "Load bitmap failed", e)
//         null
//     }
// }







// package com.rnfacerecognitiontest

// import android.content.Context
// import android.graphics.Bitmap
// import android.graphics.BitmapFactory
// import android.net.Uri
// import android.util.Log
// import com.facebook.react.bridge.*
// import com.google.mlkit.vision.common.InputImage
// import com.google.mlkit.vision.face.Face
// import com.google.mlkit.vision.face.FaceDetection
// import com.google.mlkit.vision.face.FaceDetectorOptions
// import com.google.mlkit.vision.face.FaceLandmark
// import kotlinx.coroutines.CoroutineScope
// import kotlinx.coroutines.Dispatchers
// import kotlinx.coroutines.launch
// import kotlinx.coroutines.tasks.await

// class FaceRecognitionModule(reactContext: ReactApplicationContext) :
//     ReactContextBaseJavaModule(reactContext) {

//     private val context: Context = reactApplicationContext
//     private val faceDetector by lazy {
//         val options = FaceDetectorOptions.Builder()
//             .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
//             .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
//             .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
//             .build()
//         FaceDetection.getClient(options)
//     }

//     override fun getName(): String = "FaceRecognition"

//     @ReactMethod
//     fun detectFaces(imageUri: String, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await()

//                 val result = WritableNativeArray()
//                 faces.forEach { face ->
//                     val faceData = WritableNativeMap().apply {
//                         // Bounding box
//                         val bounds = face.boundingBox
//                         val boundsMap = WritableNativeMap().apply {
//                             putInt("left", bounds.left)
//                             putInt("top", bounds.top)
//                             putInt("right", bounds.right)
//                             putInt("bottom", bounds.bottom)
//                         }
//                         putMap("boundingBox", boundsMap)

//                         // Head pose angles
//                         putDouble("headEulerAngleX", face.headEulerAngleX.toDouble())
//                         putDouble("headEulerAngleY", face.headEulerAngleY.toDouble())
//                         putDouble("headEulerAngleZ", face.headEulerAngleZ.toDouble())

//                         // Landmarks
//                         val landmarks = WritableNativeArray()
//                         face.getAllLandmarks().forEach { landmark ->
//                             val landmarkData = WritableNativeMap().apply {
//                                 putInt("type", landmark.landmarkType)
//                                 putDouble("x", landmark.position.x.toDouble())
//                                 putDouble("y", landmark.position.y.toDouble())
//                             }
//                             landmarks.pushMap(landmarkData)
//                         }
//                         putArray("landmarks", landmarks)
//                     }
//                     result.pushMap(faceData)
//                 }

//                 promise.resolve(result)
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error", e)
//                 promise.reject("DETECT_FACES_ERROR", e.message)
//             }
//         }
//     }

//     private fun loadBitmapFromUri(uriString: String): Bitmap? = try {
//         val uri = Uri.parse(uriString)
//         val inputStream = context.contentResolver.openInputStream(uri)
//         BitmapFactory.decodeStream(inputStream).also { inputStream?.close() }
//     } catch (e: Exception) {
//         Log.e("FaceRecognition", e.message ?: "Load bitmap failed", e)
//         null
//     }
// }













// package com.rnfacerecognitiontest

// import android.content.Context
// import android.graphics.Bitmap
// import android.graphics.BitmapFactory
// import android.net.Uri
// import android.util.Log
// import com.facebook.react.bridge.*
// import com.google.mlkit.vision.common.InputImage
// import com.google.mlkit.vision.face.Face
// import com.google.mlkit.vision.face.FaceDetection
// import com.google.mlkit.vision.face.FaceDetectorOptions
// import com.google.mlkit.vision.face.FaceLandmark
// import kotlinx.coroutines.CoroutineScope
// import kotlinx.coroutines.Dispatchers
// import kotlinx.coroutines.launch
// import kotlinx.coroutines.tasks.await
// import kotlin.math.sqrt

// class FaceRecognitionModule(reactContext: ReactApplicationContext) :
//     ReactContextBaseJavaModule(reactContext) {

//     private val context: Context = reactApplicationContext
//     private var referenceLandmarks: List<Pair<Float, Float>>? = null // Store reference face landmarks
//     private val faceDetector by lazy {
//         val options = FaceDetectorOptions.Builder()
//             .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
//             .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
//             .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
//             .build()
//         FaceDetection.getClient(options)
//     }

//     override fun getName(): String = "FaceRecognition"

//     // Method to store a reference face from an image URI
//     @ReactMethod
//     fun storeReferenceFace(imageUri: String, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load reference image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await()

//                 if (faces.isEmpty()) {
//                     promise.reject("NO_FACE_FOUND", "No face detected in reference image")
//                     return@launch
//                 }
//                 if (faces.size > 1) {
//                     promise.reject("MULTIPLE_FACES", "Multiple faces detected; please provide an image with one face")
//                     return@launch
//                 }

//                 // Store landmarks of the first (and only) face
//                 referenceLandmarks = faces[0].getAllLandmarks().map { landmark ->
//                     Pair(landmark.position.x, landmark.position.y)
//                 }
//                 promise.resolve("Reference face stored successfully")
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error storing reference face", e)
//                 promise.reject("STORE_REFERENCE_ERROR", e.message)
//             }
//         }
//     }

//     @ReactMethod
//     fun detectAndMatchFaces(imageUri: String, threshold: Double, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 if (referenceLandmarks == null) {
//                     promise.reject("NO_REFERENCE", "No reference face stored")
//                     return@launch
//                 }

//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await()

//                 val result = WritableNativeArray()
//                 faces.forEach { face ->
//                     val faceData = WritableNativeMap().apply {
//                         // Bounding box
//                         val bounds = face.boundingBox
//                         val boundsMap = WritableNativeMap().apply {
//                             putInt("left", bounds.left)
//                             putInt("top", bounds.top)
//                             putInt("right", bounds.right)
//                             putInt("bottom", bounds.bottom)
//                         }
//                         putMap("boundingBox", boundsMap)

//                         // Head pose angles
//                         putDouble("headEulerAngleX", face.headEulerAngleX.toDouble())
//                         putDouble("headEulerAngleY", face.headEulerAngleY.toDouble())
//                         putDouble("headEulerAngleZ", face.headEulerAngleZ.toDouble())

//                         // Landmarks
//                         val landmarks = WritableNativeArray()
//                         val currentLandmarks = face.getAllLandmarks().map { landmark ->
//                             val landmarkData = WritableNativeMap().apply {
//                                 putInt("type", landmark.landmarkType)
//                                 putDouble("x", landmark.position.x.toDouble())
//                                 putDouble("y", landmark.position.y.toDouble())
//                             }
//                             landmarks.pushMap(landmarkData)
//                             Pair(landmark.position.x, landmark.position.y)
//                         }
//                         putArray("landmarks", landmarks)

//                         // Calculate similarity score (normalized Euclidean distance)
//                         val similarityScore = calculateLandmarkSimilarity(referenceLandmarks!!, currentLandmarks)
//                         putDouble("matchScore", similarityScore)
//                         putBoolean("isMatch", similarityScore >= threshold)
//                     }
//                     result.pushMap(faceData)
//                 }

//                 promise.resolve(result)
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error detecting or matching faces", e)
//                 promise.reject("DETECT_FACES_ERROR", e.message)
//             }
//         }
//     }

//     // Calculate similarity based on Euclidean distance of landmarks
//     private fun calculateLandmarkSimilarity(refLandmarks: List<Pair<Float, Float>>, currLandmarks: List<Pair<Float, Float>>): Double {
//         if (refLandmarks.size != currLandmarks.size) {
//             return 0.0 // Different number of landmarks, no match
//         }

//         var totalDistance = 0.0
//         refLandmarks.forEachIndexed { index, (refX, refY) ->
//             val (currX, currY) = currLandmarks[index]
//             val dx = (refX - currX).toDouble()
//             val dy = (refY - currY).toDouble()
//             totalDistance += sqrt(dx * dx + dy * dy)
//         }

//         // Normalize distance to a similarity score (lower distance = higher similarity)
//         // Assuming max distance per landmark is ~1000 pixels (adjust based on image size)
//         val maxDistance = 1000.0 * refLandmarks.size
//         val normalizedDistance = totalDistance / maxDistance
//         return 1.0 - normalizedDistance.coerceIn(0.0, 1.0) // Convert to similarity (0 to 1)
//     }

//     private fun loadBitmapFromUri(uriString: String): Bitmap? = try {
//         val uri = Uri.parse(uriString)
//         val inputStream = context.contentResolver.openInputStream(uri)
//         BitmapFactory.decodeStream(inputStream).also { inputStream?.close() }
//     } catch (e: Exception) {
//         Log.e("FaceRecognition", e.message ?: "Load bitmap failed", e)
//         null
//     }
// }











// package com.rnfacerecognition

// import android.content.Context
// import android.graphics.Bitmap
// import android.graphics.BitmapFactory
// import android.net.Uri
// import android.util.Log
// import com.facebook.react.bridge.*
// import com.google.mlkit.vision.common.InputImage
// import com.google.mlkit.vision.face.Face
// import com.google.mlkit.vision.face.FaceDetection
// import com.google.mlkit.vision.face.FaceDetectorOptions
// import com.google.mlkit.vision.face.FaceLandmark
// import kotlinx.coroutines.CoroutineScope
// import kotlinx.coroutines.Dispatchers
// import kotlinx.coroutines.launch
// import kotlinx.coroutines.tasks.await
// import java.util.UUID
// import kotlin.math.sqrt

// data class StoredFace(
//     val id: String,
//     val name: String,
//     val landmarks: List<Pair<Float, Float>>
// )

// class FaceRecognitionModule(reactContext: ReactApplicationContext) :
//     ReactContextBaseJavaModule(reactContext) {

//     private val context: Context = reactApplicationContext
//     private val storedFaces = mutableListOf<StoredFace>() // In-memory storage
//     private val faceDetector by lazy {
//         val options = FaceDetectorOptions.Builder()
//             .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
//             .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
//             .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
//             .build()
//         FaceDetection.getClient(options)
//     }

//     override fun getName(): String = "FaceRecognition"

//     @ReactMethod
//     fun storeReferenceFace(imageUri: String, name: String, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 if (name.isBlank()) {
//                     promise.reject("INVALID_NAME", "Name cannot be empty")
//                     return@launch
//                 }
//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load reference image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await()

//                 if (faces.isEmpty()) {
//                     promise.reject("NO_FACE_FOUND", "No face detected in reference image")
//                     return@launch
//                 }
//                 if (faces.size > 1) {
//                     promise.reject("MULTIPLE_FACES", "Multiple faces detected; please provide an image with one face")
//                     return@launch
//                 }

//                 val landmarks = faces[0].getAllLandmarks().map { landmark ->
//                     Pair(landmark.position.x, landmark.position.y)
//                 }
//                 val faceId = UUID.randomUUID().toString()
//                 storedFaces.add(StoredFace(faceId, name, landmarks))
//                 promise.resolve("Reference face for $name stored successfully")
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error storing reference face", e)
//                 promise.reject("STORE_REFERENCE_ERROR", e.message)
//             }
//         }
//     }

//     @ReactMethod
//     fun getStoredFaces(promise: Promise) {
//         try {
//             val result = WritableNativeArray()
//             storedFaces.forEach { face ->
//                 val faceData = WritableNativeMap().apply {
//                     putString("id", face.id)
//                     putString("name", face.name)
//                 }
//                 result.pushMap(faceData)
//             }
//             promise.resolve(result)
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error retrieving stored faces", e)
//             promise.reject("GET_FACES_ERROR", e.message)
//         }
//     }

//     @ReactMethod
//     fun deleteReferenceFace(faceId: String, promise: Promise) {
//         try {
//             val removed = storedFaces.removeIf { it.id == faceId }
//             if (removed) {
//                 promise.resolve("Face deleted successfully")
//             } else {
//                 promise.reject("FACE_NOT_FOUND", "Face with ID $faceId not found")
//             }
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error deleting face", e)
//             promise.reject("DELETE_FACE_ERROR", e.message)
//         }
//     }

//     @ReactMethod
//     fun detectAndMatchFaces(imageUri: String, threshold: Double, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 if (storedFaces.isEmpty()) {
//                     promise.reject("NO_REFERENCE", "No reference faces stored")
//                     return@launch
//                 }

//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await()

//                 val result = WritableNativeArray()
//                 faces.forEach { face ->
//                     val faceData = WritableNativeMap().apply {
//                         // Bounding box
//                         val bounds = face.boundingBox
//                         val boundsMap = WritableNativeMap().apply {
//                             putInt("left", bounds.left)
//                             putInt("top", bounds.top)
//                             putInt("right", bounds.right)
//                             putInt("bottom", bounds.bottom)
//                         }
//                         putMap("boundingBox", boundsMap)

//                         // Head pose angles
//                         putDouble("headEulerAngleX", face.headEulerAngleX.toDouble())
//                         putDouble("headEulerAngleY", face.headEulerAngleY.toDouble())
//                         putDouble("headEulerAngleZ", face.headEulerAngleZ.toDouble())

//                         // Landmarks
//                         val landmarks = WritableNativeArray()
//                         val currentLandmarks = face.getAllLandmarks().map { landmark ->
//                             val landmarkData = WritableNativeMap().apply {
//                                 putInt("type", landmark.landmarkType)
//                                 putDouble("x", landmark.position.x.toDouble())
//                                 putDouble("y", landmark.position.y.toDouble())
//                             }
//                             landmarks.pushMap(landmarkData)
//                             Pair(landmark.position.x, landmark.position.y)
//                         }
//                         putArray("landmarks", landmarks)

//                         // Find best match among stored faces
//                         val bestMatch = storedFaces.map { storedFace ->
//                             val score = calculateLandmarkSimilarity(storedFace.landmarks, currentLandmarks)
//                             Triple(storedFace.id, storedFace.name, score)
//                         }.maxByOrNull { it.third } ?: Triple("", "", 0.0)

//                         putString("matchedFaceId", bestMatch.first)
//                         putString("matchedName", bestMatch.second)
//                         putDouble("matchScore", bestMatch.third)
//                         putBoolean("isMatch", bestMatch.third >= threshold)
//                     }
//                     result.pushMap(faceData)
//                 }

//                 promise.resolve(result)
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error detecting or matching faces", e)
//                 promise.reject("DETECT_FACES_ERROR", e.message)
//             }
//         }
//     }

//     private fun calculateLandmarkSimilarity(refLandmarks: List<Pair<Float, Float>>, currLandmarks: List<Pair<Float, Float>>): Double {
//         if (refLandmarks.size != currLandmarks.size) {
//             return 0.0
//         }

//         var totalDistance = 0.0
//         refLandmarks.forEachIndexed { index, (refX, refY) ->
//             val (currX, currY) = currLandmarks[index]
//             val dx = (refX - currX).toDouble()
//             val dy = (refY - currY).toDouble()
//             totalDistance += sqrt(dx * dx + dy * dy)
//         }

//         val maxDistance = 1000.0 * refLandmarks.size
//         val normalizedDistance = totalDistance / maxDistance
//         return 1.0 - normalizedDistance.coerceIn(0.0, 1.0)
//     }

//     private fun loadBitmapFromUri(uriString: String): Bitmap? = try {
//         val uri = Uri.parse(uriString)
//         val inputStream = context.contentResolver.openInputStream(uri)
//         BitmapFactory.decodeStream(inputStream).also { inputStream?.close() }
//     } catch (e: Exception) {
//         Log.e("FaceRecognition", e.message ?: "Load bitmap failed", e)
//         null
//     }
// }













// package com.rnfacerecognition

// import android.content.Context
// import android.graphics.Bitmap
// import android.graphics.BitmapFactory
// import android.net.Uri
// import android.util.Log
// import com.facebook.react.bridge.*
// import com.google.mlkit.vision.common.InputImage
// import com.google.mlkit.vision.face.Face
// import com.google.mlkit.vision.face.FaceDetection
// import com.google.mlkit.vision.face.FaceDetectorOptions
// import com.google.mlkit.vision.face.FaceLandmark
// import kotlinx.coroutines.CoroutineScope
// import kotlinx.coroutines.Dispatchers
// import kotlinx.coroutines.launch
// import kotlinx.coroutines.tasks.await
// import java.util.UUID
// import kotlin.math.sqrt

// data class StoredFace(
//     val id: String,
//     val name: String,
//     val landmarks: List<Pair<Float, Float>>
// )

// class FaceRecognitionModule(reactContext: ReactApplicationContext) :
//     ReactContextBaseJavaModule(reactContext) {

//     private val context: Context = reactApplicationContext
//     private val storedFaces = mutableListOf<StoredFace>() // In-memory storage
//     private val faceDetector by lazy {
//         val options = FaceDetectorOptions.Builder()
//             .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
//             .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
//             .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
//             .build()
//         FaceDetection.getClient(options)
//     }

//     override fun getName(): String = "FaceRecognition"

//     @ReactMethod
//     fun storeReferenceFace(imageUri: String, name: String, faceId: String, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 if (name.isBlank()) {
//                     promise.reject("INVALID_NAME", "Name cannot be empty")
//                     return@launch
//                 }
//                 if (faceId.isBlank()) {
//                     promise.reject("INVALID_ID", "Face ID cannot be empty")
//                     return@launch
//                 }
//                 if (storedFaces.any { it.id == faceId }) {
//                     promise.reject("ID_EXISTS", "Face ID $faceId already exists")
//                     return@launch
//                 }
//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load reference image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await()

//                 if (faces.isEmpty()) {
//                     promise.reject("NO_FACE_FOUND", "No face detected in reference image")
//                     return@launch
//                 }
//                 if (faces.size > 1) {
//                     promise.reject("MULTIPLE_FACES", "Multiple faces detected; please provide an image with one face")
//                     return@launch
//                 }

//                 val landmarks = faces[0].getAllLandmarks().map { landmark ->
//                     Pair(landmark.position.x, landmark.position.y)
//                 }
//                 storedFaces.add(StoredFace(faceId, name, landmarks))
//                 promise.resolve("Reference face for $name stored successfully with ID $faceId")
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error storing reference face", e)
//                 promise.reject("STORE_REFERENCE_ERROR", e.message)
//             }
//         }
//     }

//     @ReactMethod
//     fun getStoredFaces(promise: Promise) {
//         try {
//             val result = WritableNativeArray()
//             storedFaces.forEach { face ->
//                 val faceData = WritableNativeMap().apply {
//                     putString("id", face.id)
//                     putString("name", face.name)
//                 }
//                 result.pushMap(faceData)
//             }
//             promise.resolve(result)
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error retrieving stored faces", e)
//             promise.reject("GET_FACES_ERROR", e.message)
//         }
//     }

//     @ReactMethod
//     fun deleteReferenceFace(faceId: String, promise: Promise) {
//         try {
//             val removed = storedFaces.removeIf { it.id == faceId }
//             if (removed) {
//                 promise.resolve("Face deleted successfully")
//             } else {
//                 promise.reject("FACE_NOT_FOUND", "Face with ID $faceId not found")
//             }
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error deleting face", e)
//             promise.reject("DELETE_FACE_ERROR", e.message)
//         }
//     }

//     @ReactMethod
//     fun detectAndMatchFaces(imageUri: String, faceId: String, threshold: Double, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 val storedFace = storedFaces.find { it.id == faceId }
//                     ?: run {
//                         promise.reject("NO_REFERENCE", "No reference face found for ID $faceId")
//                         return@launch
//                     }

//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await()

//                 val result = WritableNativeArray()
//                 faces.forEach { face ->
//                     val faceData = WritableNativeMap().apply {
//                         // Bounding box
//                         val bounds = face.boundingBox
//                         val boundsMap = WritableNativeMap().apply {
//                             putInt("left", bounds.left)
//                             putInt("top", bounds.top)
//                             putInt("right", bounds.right)
//                             putInt("bottom", bounds.bottom)
//                         }
//                         putMap("boundingBox", boundsMap)

//                         // Head pose angles
//                         putDouble("headEulerAngleX", face.headEulerAngleX.toDouble())
//                         putDouble("headEulerAngleY", face.headEulerAngleY.toDouble())
//                         putDouble("headEulerAngleZ", face.headEulerAngleZ.toDouble())

//                         // Landmarks
//                         val landmarks = WritableNativeArray()
//                         val currentLandmarks = face.getAllLandmarks().map { landmark ->
//                             val landmarkData = WritableNativeMap().apply {
//                                 putInt("type", landmark.landmarkType)
//                                 putDouble("x", landmark.position.x.toDouble())
//                                 putDouble("y", landmark.position.y.toDouble())
//                             }
//                             landmarks.pushMap(landmarkData)
//                             Pair(landmark.position.x, landmark.position.y)
//                         }
//                         putArray("landmarks", landmarks)

//                         // Calculate match score for the specified face ID
//                         val score = calculateLandmarkSimilarity(storedFace.landmarks, currentLandmarks)
//                         putString("matchedFaceId", storedFace.id)
//                         putString("matchedName", storedFace.name)
//                         putDouble("matchScore", score)
//                         putBoolean("isMatch", score >= threshold)
//                     }
//                     result.pushMap(faceData)
//                 }

//                 promise.resolve(result)
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error detecting or matching faces", e)
//                 promise.reject("DETECT_FACES_ERROR", e.message)
//             }
//         }
//     }

//     private fun calculateLandmarkSimilarity(refLandmarks: List<Pair<Float, Float>>, currLandmarks: List<Pair<Float, Float>>): Double {
//         if (refLandmarks.size != currLandmarks.size) {
//             return 0.0
//         }

//         var totalDistance = 0.0
//         refLandmarks.forEachIndexed { index, (refX, refY) ->
//             val (currX, currY) = currLandmarks[index]
//             val dx = (refX - currX).toDouble()
//             val dy = (refY - currY).toDouble()
//             totalDistance += sqrt(dx * dx + dy * dy)
//         }

//         val maxDistance = 1000.0 * refLandmarks.size
//         val normalizedDistance = totalDistance / maxDistance
//         return 1.0 - normalizedDistance.coerceIn(0.0, 1.0)
//     }

//     private fun loadBitmapFromUri(uriString: String): Bitmap? = try {
//         val uri = Uri.parse(uriString)
//         val inputStream = context.contentResolver.openInputStream(uri)
//         BitmapFactory.decodeStream(inputStream).also { inputStream?.close() }
//     } catch (e: Exception) {
//         Log.e("FaceRecognition", e.message ?: "Load bitmap failed", e)
//         null
//     }
// }










// package com.rnfacerecognition

// import android.content.Context
// import android.graphics.Bitmap
// import android.graphics.BitmapFactory
// import android.net.Uri
// import android.util.Log
// import com.facebook.react.bridge.*
// import com.google.mlkit.vision.common.InputImage
// import com.google.mlkit.vision.face.FaceDetection
// import com.google.mlkit.vision.face.FaceDetectorOptions
// import kotlinx.coroutines.CoroutineScope
// import kotlinx.coroutines.Dispatchers
// import kotlinx.coroutines.launch
// import kotlinx.coroutines.tasks.await
// import kotlin.math.sqrt

// // Mutable StoredFace so we can update landmarks and name
// data class StoredFace(
//     val id: String,
//     var name: String,
//     var landmarks: List<Pair<Float, Float>>
// )

// class FaceRecognitionModule(reactContext: ReactApplicationContext) :
//     ReactContextBaseJavaModule(reactContext) {

//     private val context: Context = reactApplicationContext
//     private val storedFaces = mutableListOf<StoredFace>()

//     private val faceDetector by lazy {
//         val options = FaceDetectorOptions.Builder()
//             .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
//             .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
//             .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
//             .build()
//         FaceDetection.getClient(options)
//     }

//     override fun getName(): String = "FaceRecognition"

//     // Store a reference face
//     @ReactMethod
//     fun storeReferenceFace(imageUri: String, name: String, faceId: String, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 if (name.isBlank()) {
//                     promise.reject("INVALID_NAME", "Name cannot be empty")
//                     return@launch
//                 }
//                 if (faceId.isBlank()) {
//                     promise.reject("INVALID_ID", "Face ID cannot be empty")
//                     return@launch
//                 }

//                 val bitmap = loadBitmapFromUri(imageUri)
//                     ?: throw Throwable("Unable to load reference image")
//                 val image = InputImage.fromBitmap(bitmap, 0)

//                 val faces = faceDetector.process(image)
//                     .addOnFailureListener { e -> throw e }
//                     .await()

//                 if (faces.isEmpty()) {
//                     promise.reject("NO_FACE_FOUND", "No face detected in reference image")
//                     return@launch
//                 }
//                 if (faces.size > 1) {
//                     promise.reject(
//                         "MULTIPLE_FACES",
//                         "Multiple faces detected; please provide an image with one face"
//                     )
//                     return@launch
//                 }

//                 val landmarks = faces[0].getAllLandmarks().map { landmark ->
//                     Pair(landmark.position.x, landmark.position.y)
//                 }

//                 // Check existing faceId
//                 val existingFace = storedFaces.find { it.id == faceId }
//                 if (existingFace != null) {
//                     val similarity = calculateLandmarkSimilarity(existingFace.landmarks, landmarks)
//                     if (similarity < 0.7) {
//                         promise.reject(
//                             "FACE_MISMATCH",
//                             "The provided face image does not match the existing faceId"
//                         )
//                         return@launch
//                     } else {
//                         existingFace.name = name
//                         existingFace.landmarks = landmarks
//                         promise.resolve("Reference face updated for ID $faceId")
//                         return@launch
//                     }
//                 }

//                 // Check duplicates
//                 val duplicateFace = storedFaces.any { calculateLandmarkSimilarity(it.landmarks, landmarks) >= 0.9 }
//                 if (duplicateFace) {
//                     promise.reject("DUPLICATE_FACE", "This face is already stored under a different ID")
//                     return@launch
//                 }

//                 storedFaces.add(StoredFace(faceId, name, landmarks))
//                 promise.resolve("Reference face stored successfully with ID $faceId")

//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error storing reference face", e)
//                 promise.reject("STORE_REFERENCE_ERROR", e.message)
//             }
//         }
//     }

//     // Get all stored faces
//     @ReactMethod
//     fun getStoredFaces(promise: Promise) {
//         try {
//             val result = WritableNativeArray()
//             storedFaces.forEach { face ->
//                 val faceData = WritableNativeMap().apply {
//                     putString("id", face.id)
//                     putString("name", face.name)
//                 }
//                 result.pushMap(faceData)
//             }
//             promise.resolve(result)
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error retrieving stored faces", e)
//             promise.reject("GET_FACES_ERROR", e.message)
//         }
//     }

//     // Delete a stored face
//     @ReactMethod
//     fun deleteReferenceFace(faceId: String, promise: Promise) {
//         try {
//             val removed = storedFaces.removeIf { it.id == faceId }
//             if (removed) {
//                 promise.resolve("Face deleted successfully")
//             } else {
//                 promise.reject("FACE_NOT_FOUND", "Face with ID $faceId not found")
//             }
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error deleting face", e)
//             promise.reject("DELETE_FACE_ERROR", e.message)
//         }
//     }

//     // Detect and match face with a single reference faceId
//     // @ReactMethod
//     // fun detectAndMatchFaces(imageUri: String, faceId: String, threshold: Double, promise: Promise) {
//     //     CoroutineScope(Dispatchers.IO).launch {
//     //         try {
//     //             val storedFace = storedFaces.find { it.id == faceId }
//     //                 ?: run {
//     //                     promise.reject("NO_REFERENCE", "No reference face found for ID $faceId")
//     //                     return@launch
//     //                 }

//     //             val bitmap = loadBitmapFromUri(imageUri)
//     //                 ?: throw Throwable("Unable to load image")
//     //             val image = InputImage.fromBitmap(bitmap, 0)

//     //             val faces = faceDetector.process(image)
//     //                 .addOnFailureListener { e -> throw e }
//     //                 .await()

//     //             if (faces.isEmpty()) {
//     //                 promise.reject("NO_FACE_FOUND", "No face detected in the image")
//     //                 return@launch
//     //             }
//     //             if (faces.size > 1) {
//     //                 promise.reject("MULTIPLE_FACES", "Multiple faces detected; provide an image with one face")
//     //                 return@launch
//     //             }

//     //             val face = faces[0]

//     //             val currentLandmarks = face.getAllLandmarks().map { landmark ->
//     //                 Pair(landmark.position.x, landmark.position.y)
//     //             }

//     //             val score = calculateLandmarkSimilarity(storedFace.landmarks, currentLandmarks)
//     //             val isMatch = score >= threshold

//     //             if(storedFace.id==faceId){
//     //                 val faceData = WritableNativeMap().apply {
//     //                 putString("matchedFaceId", storedFace.id)
//     //                 putString("matchedName", storedFace.name)
//     //                 putDouble("matchScore", score)
//     //                 putBoolean("isMatch", isMatch)

//     //                 // Optional: bounding box
//     //                 val bounds = face.boundingBox
//     //                 val boundsMap = WritableNativeMap().apply {
//     //                     putInt("left", bounds.left)
//     //                     putInt("top", bounds.top)
//     //                     putInt("right", bounds.right)
//     //                     putInt("bottom", bounds.bottom)
//     //                 }
//     //                 putMap("boundingBox", boundsMap)
//     //             }
//     //             }

//     //             promise.resolve(faceData)
//     //         } catch (e: Exception) {
//     //             Log.e("FaceRecognition", e.message ?: "Error detecting or matching faces", e)
//     //             promise.reject("DETECT_FACES_ERROR", e.message)
//     //         }
//     //     }
//     // }


//     @ReactMethod
// fun detectAndMatchFaces(imageUri: String, faceId: String, threshold: Double, promise: Promise) {
//     CoroutineScope(Dispatchers.IO).launch {
//         try {
//             val storedFace = storedFaces.find { it.id == faceId }
//                 ?: run {
//                     promise.reject("NO_REFERENCE", "No reference face found for ID $faceId")
//                     return@launch
//                 }

//             val bitmap = loadBitmapFromUri(imageUri)
//                 ?: throw Throwable("Unable to load image")

//             val image = InputImage.fromBitmap(bitmap, 0)

//             // Process the image
//             val faces = faceDetector.process(image).await()

//             if (faces.isEmpty()) {
//                 promise.reject("NO_FACE_FOUND", "No face detected in the image")
//                 return@launch
//             }
//             if (faces.size > 1) {
//                 promise.reject("MULTIPLE_FACES", "Multiple faces detected; provide an image with one face")
//                 return@launch
//             }

//             val face = faces[0]

//             val currentLandmarks = face.allLandmarks.map { landmark ->
//                 Pair(landmark.position.x, landmark.position.y)
//             }

//             val score = calculateLandmarkSimilarity(storedFace.landmarks, currentLandmarks)
//             val isMatch = score >= threshold

//             val faceData = WritableNativeMap().apply {
//                 putString("matchedFaceId", storedFace.id)
//                 putString("matchedName", storedFace.name)
//                 putDouble("matchScore", score)
//                 putBoolean("isMatch", isMatch)

//                 // Add bounding box
//                 val bounds = face.boundingBox
//                 val boundsMap = WritableNativeMap().apply {
//                     putInt("left", bounds.left)
//                     putInt("top", bounds.top)
//                     putInt("right", bounds.right)
//                     putInt("bottom", bounds.bottom)
//                 }
//                 putMap("boundingBox", boundsMap)
//             }

//             promise.resolve(faceData)

//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error detecting or matching faces", e)
//             promise.reject("DETECT_FACES_ERROR", e.message)
//         }
//     }
// }


//     // Landmark similarity calculation
//     private fun calculateLandmarkSimilarity(
//         refLandmarks: List<Pair<Float, Float>>,
//         currLandmarks: List<Pair<Float, Float>>
//     ): Double {
//         if (refLandmarks.size != currLandmarks.size) return 0.0

//         var totalDistance = 0.0
//         refLandmarks.forEachIndexed { index, (refX, refY) ->
//             val (currX, currY) = currLandmarks[index]
//             val dx = (refX - currX).toDouble()
//             val dy = (refY - currY).toDouble()
//             totalDistance += kotlin.math.sqrt(dx * dx + dy * dy)
//         }

//         val maxDistance = 1000.0 * refLandmarks.size
//         val normalizedDistance = totalDistance / maxDistance
//         return 1.0 - normalizedDistance.coerceIn(0.0, 1.0)
//     }

//     // Load bitmap from URI
//     private fun loadBitmapFromUri(uriString: String): Bitmap? = try {
//         val uri = Uri.parse(uriString)
//         val inputStream = context.contentResolver.openInputStream(uri)
//         BitmapFactory.decodeStream(inputStream).also { inputStream?.close() }
//     } catch (e: Exception) {
//         Log.e("FaceRecognition", e.message ?: "Load bitmap failed", e)
//         null
//     }
// }










// package com.rnfacerecognition

// import android.content.Context
// import android.graphics.Bitmap
// import android.graphics.BitmapFactory
// import android.net.Uri
// import android.util.Log
// import com.facebook.react.bridge.*
// import com.google.gson.Gson
// import com.google.gson.reflect.TypeToken
// import com.google.mlkit.vision.common.InputImage
// import com.google.mlkit.vision.face.FaceDetection
// import com.google.mlkit.vision.face.FaceDetectorOptions
// import kotlin.math.sqrt
// import kotlinx.coroutines.CoroutineScope
// import kotlinx.coroutines.Dispatchers
// import kotlinx.coroutines.launch
// import kotlinx.coroutines.tasks.await

// // Mutable StoredFace so we can update landmarks and name
// data class StoredFace(val id: String, var name: String, var landmarks: List<Pair<Float, Float>>)

// class FaceRecognitionModule(reactContext: ReactApplicationContext) :
//     ReactContextBaseJavaModule(reactContext) {
//     private val context: Context = reactApplicationContext
//     private val storedFaces = mutableListOf<StoredFace>()
//     private val gson = Gson()
//     private val sharedPreferences =
//         reactApplicationContext.getSharedPreferences("FaceRecognitionPrefs", Context.MODE_PRIVATE)
//     private val faceDetector by lazy {
//         val options =
//             FaceDetectorOptions.Builder()
//                 .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
//                 .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
//                 .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
//                 .build()
//         FaceDetection.getClient(options)
//     }

//     init {
//         loadStoredFaces()
//     }

//     override fun getName(): String = "FaceRecognition"
//     // Store a reference face
//     @ReactMethod
//     fun storeReferenceFace(imageUri: String, name: String, faceId: String, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 if (name.isBlank()) {
//                     promise.reject("INVALID_NAME", "Name cannot be empty")
//                     return@launch
//                 }
//                 if (faceId.isBlank()) {
//                     promise.reject("INVALID_ID", "Face ID cannot be empty")
//                     return@launch
//                 }
//                 val bitmap =
//                     loadBitmapFromUri(imageUri) ?: throw Throwable("Unable to load reference image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces =
//                     faceDetector.process(image).addOnFailureListener { e -> throw e }.await()
//                 if (faces.isEmpty()) {
//                     promise.reject("NO_FACE_FOUND", "No face detected in reference image")
//                     return@launch
//                 }
//                 if (faces.size > 1) {
//                     promise.reject(
//                         "MULTIPLE_FACES",
//                         "Multiple faces detected; please provide an image with one face"
//                     )
//                     return@launch
//                 }
//                 val landmarks =
//                     faces[0].getAllLandmarks().map { landmark ->
//                         Pair(landmark.position.x, landmark.position.y)
//                     }
//                 // Check existing faceId
//                 val existingFace = storedFaces.find { it.id == faceId }
//                 if (existingFace != null) {
//                     val similarity = calculateLandmarkSimilarity(existingFace.landmarks, landmarks)
//                     if (similarity < 0.7) {
//                         promise.reject(
//                             "FACE_MISMATCH",
//                             "The provided face image does not match the existing faceId"
//                         )
//                         return@launch
//                     } else {
//                         existingFace.name = name
//                         existingFace.landmarks = landmarks
//                         saveStoredFaces()
//                         promise.resolve("Reference face updated for ID $faceId")
//                         return@launch
//                     }
//                 }
//                 // Check duplicates
//                 val duplicateFace =
//                     storedFaces.any { calculateLandmarkSimilarity(it.landmarks, landmarks) >= 0.9 }
//                 if (duplicateFace) {
//                     promise.reject(
//                         "DUPLICATE_FACE",
//                         "This face is already stored under a different ID"
//                     )
//                     return@launch
//                 }
//                 storedFaces.add(StoredFace(faceId, name, landmarks))
//                 saveStoredFaces()
//                 promise.resolve("Reference face stored successfully with ID $faceId")
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error storing reference face", e)
//                 promise.reject("STORE_REFERENCE_ERROR", e.message)
//             }
//         }
//     }
//     // Get all stored faces
//     @ReactMethod
//     fun getStoredFaces(promise: Promise) {
//         try {
//             val result = WritableNativeArray()
//             storedFaces.forEach { face ->
//                 val faceData =
//                     WritableNativeMap().apply {
//                         putString("id", face.id)
//                         putString("name", face.name)
//                     }
//                 result.pushMap(faceData)
//             }
//             promise.resolve(result)
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error retrieving stored faces", e)
//             promise.reject("GET_FACES_ERROR", e.message)
//         }
//     }
//     // Delete a stored face
//     @ReactMethod
//     fun deleteReferenceFace(faceId: String, promise: Promise) {
//         try {
//             val removed = storedFaces.removeIf { it.id == faceId }
//             if (removed) {
//                 saveStoredFaces()
//                 promise.resolve("Face deleted successfully")
//             } else {
//                 promise.reject("FACE_NOT_FOUND", "Face with ID $faceId not found")
//             }
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error deleting face", e)
//             promise.reject("DELETE_FACE_ERROR", e.message)
//         }
//     }

//     @ReactMethod
//     fun detectAndMatchFaces(imageUri: String, faceId: String, threshold: Double, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 val storedFace =
//                     storedFaces.find { it.id == faceId }
//                         ?: run {
//                             promise.reject("NO_REFERENCE", "No reference face found for ID $faceId")
//                             return@launch
//                         }
//                 val bitmap = loadBitmapFromUri(imageUri) ?: throw Throwable("Unable to load image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 // Process the image
//                 val faces = faceDetector.process(image).await()
//                 if (faces.isEmpty()) {
//                     promise.reject("NO_FACE_FOUND", "No face detected in the image")
//                     return@launch
//                 }
//                 if (faces.size > 1) {
//                     promise.reject(
//                         "MULTIPLE_FACES",
//                         "Multiple faces detected; provide an image with one face"
//                     )
//                     return@launch
//                 }
//                 val face = faces[0]
//                 val currentLandmarks =
//                     face.allLandmarks.map { landmark ->
//                         Pair(landmark.position.x, landmark.position.y)
//                     }
//                 val score = calculateLandmarkSimilarity(storedFace.landmarks, currentLandmarks)
//                 val isMatch = score >= threshold
//                 val faceData =
//                     WritableNativeMap().apply {
//                         putString("matchedFaceId", storedFace.id)
//                         putString("matchedName", storedFace.name)
//                         putDouble("matchScore", score)
//                         putBoolean("isMatch", isMatch)
//                         // Add bounding box
//                         val bounds = face.boundingBox
//                         val boundsMap =
//                             WritableNativeMap().apply {
//                                 putInt("left", bounds.left)
//                                 putInt("top", bounds.top)
//                                 putInt("right", bounds.right)
//                                 putInt("bottom", bounds.bottom)
//                             }
//                         putMap("boundingBox", boundsMap)
//                     }
//                 promise.resolve(faceData)
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error detecting or matching faces", e)
//                 promise.reject("DETECT_FACES_ERROR", e.message)
//             }
//         }
//     }
//     // Landmark similarity calculation
//     private fun calculateLandmarkSimilarity(
//         refLandmarks: List<Pair<Float, Float>>,
//         currLandmarks: List<Pair<Float, Float>>
//     ): Double {
//         if (refLandmarks.size != currLandmarks.size) return 0.0
//         var totalDistance = 0.0
//         refLandmarks.forEachIndexed { index, (refX, refY) ->
//             val (currX, currY) = currLandmarks[index]
//             val dx = (refX - currX).toDouble()
//             val dy = (refY - currY).toDouble()
//             totalDistance += kotlin.math.sqrt(dx * dx + dy * dy)
//         }
//         val maxDistance = 1000.0 * refLandmarks.size
//         val normalizedDistance = totalDistance / maxDistance
//         return 1.0 - normalizedDistance.coerceIn(0.0, 1.0)
//     }
//     // Load bitmap from URI
//     private fun loadBitmapFromUri(uriString: String): Bitmap? =
//         try {
//             val uri = Uri.parse(uriString)
//             val inputStream = context.contentResolver.openInputStream(uri)
//             BitmapFactory.decodeStream(inputStream).also { inputStream?.close() }
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Load bitmap failed", e)
//             null
//         }

//     private fun loadStoredFaces() {
//         val json = sharedPreferences.getString("stored_faces", null) ?: return
//         val type = object : TypeToken<MutableList<StoredFace>>() {}.type
//         val loadedFaces: MutableList<StoredFace> = gson.fromJson(json, type)
//         storedFaces.clear()
//         storedFaces.addAll(loadedFaces)
//     }

//     private fun saveStoredFaces() {
//         val json = gson.toJson(storedFaces)
//         sharedPreferences.edit().putString("stored_faces", json).apply()
//     }
// }




// package com.rnfacerecognition

// import android.content.Context
// import android.graphics.Bitmap
// import android.graphics.BitmapFactory
// import android.net.Uri
// import android.util.Log
// import com.facebook.react.bridge.*
// import com.google.gson.Gson
// import com.google.gson.reflect.TypeToken
// import com.google.mlkit.vision.common.InputImage
// import com.google.mlkit.vision.face.FaceDetection
// import com.google.mlkit.vision.face.FaceDetectorOptions
// import kotlinx.coroutines.CoroutineScope
// import kotlinx.coroutines.Dispatchers
// import kotlinx.coroutines.launch
// import kotlinx.coroutines.tasks.await
// import kotlin.math.sqrt

// // Mutable StoredFace so we can update landmarks and name
// data class StoredFace(val id: String, var name: String, var landmarks: List<Pair<Float, Float>>)

// class FaceRecognitionModule(reactContext: ReactApplicationContext) :
//     ReactContextBaseJavaModule(reactContext) {
//     private val context: Context = reactApplicationContext
//     private val storedFaces = mutableListOf<StoredFace>()
//     private val gson = Gson()
//     private val sharedPreferences =
//         reactApplicationContext.getSharedPreferences("FaceRecognitionPrefs", Context.MODE_PRIVATE)
//     private val faceDetector by lazy {
//         val options =
//             FaceDetectorOptions.Builder()
//                 .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
//                 .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
//                 .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
//                 .build()
//         FaceDetection.getClient(options)
//     }

//     init {
//         loadStoredFaces()
//     }

//     override fun getName(): String = "FaceRecognition"

//     // Store a reference face
//     @ReactMethod
//     fun storeReferenceFace(imageUri: String, name: String, faceId: String, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 if (name.isBlank()) {
//                     promise.reject("INVALID_NAME", "Name cannot be empty")
//                     return@launch
//                 }
//                 if (faceId.isBlank()) {
//                     promise.reject("INVALID_ID", "Face ID cannot be empty")
//                     return@launch
//                 }
//                 val bitmap =
//                     loadBitmapFromUri(imageUri) ?: throw Throwable("Unable to load reference image")
//                 val image = InputImage.fromBitmap(bitmap, 0)
//                 val faces =
//                     faceDetector.process(image).addOnFailureListener { e -> throw e }.await()
//                 if (faces.isEmpty()) {
//                     promise.reject("NO_FACE_FOUND", "No face detected in reference image")
//                     return@launch
//                 }
//                 if (faces.size > 1) {
//                     promise.reject(
//                         "MULTIPLE_FACES",
//                         "Multiple faces detected; please provide an image with one face"
//                     )
//                     return@launch
//                 }
//                 val landmarks =
//                     faces[0].getAllLandmarks().map { landmark ->
//                         Pair(landmark.position.x, landmark.position.y)
//                     }

//                 // Check existing faceId
//                 val existingFace = storedFaces.find { it.id == faceId }
//                 if (existingFace != null) {
//                     val similarity = calculateLandmarkSimilarity(existingFace.landmarks, landmarks)
//                     if (similarity < 0.7) {
//                         promise.reject(
//                             "FACE_MISMATCH",
//                             "The provided face image does not match the existing faceId"
//                         )
//                         return@launch
//                     } else {
//                         existingFace.name = name
//                         existingFace.landmarks = landmarks
//                         saveStoredFaces()
//                         promise.resolve("Reference face updated for ID $faceId")
//                         return@launch
//                     }
//                 }

//                 // Check duplicates with other faces
//                 val duplicateFace =
//                     storedFaces.any { calculateLandmarkSimilarity(it.landmarks, landmarks) >= 0.9 }
//                 if (duplicateFace) {
//                     promise.reject(
//                         "DUPLICATE_FACE",
//                         "This face is already stored under a different ID"
//                     )
//                     return@launch
//                 }

//                 storedFaces.add(StoredFace(faceId, name, landmarks))
//                 saveStoredFaces()
//                 promise.resolve("Reference face stored successfully with ID $faceId")
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error storing reference face", e)
//                 promise.reject("STORE_REFERENCE_ERROR", e.message)
//             }
//         }
//     }

//     // Get all stored faces
//     @ReactMethod
//     fun getStoredFaces(promise: Promise) {
//         try {
//             val result = WritableNativeArray()
//             storedFaces.forEach { face ->
//                 val faceData =
//                     WritableNativeMap().apply {
//                         putString("id", face.id)
//                         putString("name", face.name)
//                     }
//                 result.pushMap(faceData)
//             }
//             promise.resolve(result)
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error retrieving stored faces", e)
//             promise.reject("GET_FACES_ERROR", e.message)
//         }
//     }

//     // Delete a stored face
//     @ReactMethod
//     fun deleteReferenceFace(faceId: String, promise: Promise) {
//         try {
//             val removed = storedFaces.removeIf { it.id == faceId }
//             if (removed) {
//                 saveStoredFaces()
//                 promise.resolve("Face deleted successfully")
//             } else {
//                 promise.reject("FACE_NOT_FOUND", "Face with ID $faceId not found")
//             }
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Error deleting face", e)
//             promise.reject("DELETE_FACE_ERROR", e.message)
//         }
//     }

//     // Detect and match a face against a specific faceId
//     @ReactMethod
//     fun detectAndMatchFaces(imageUri: String, faceId: String, threshold: Double, promise: Promise) {
//         CoroutineScope(Dispatchers.IO).launch {
//             try {
//                 val storedFace =
//                     storedFaces.find { it.id == faceId }
//                         ?: run {
//                             promise.reject("NO_REFERENCE", "No reference face found for ID $faceId")
//                             return@launch
//                         }

//                 val bitmap = loadBitmapFromUri(imageUri) ?: throw Throwable("Unable to load image")
//                 val image = InputImage.fromBitmap(bitmap, 0)

//                 val faces = faceDetector.process(image).await()
//                 if (faces.isEmpty()) {
//                     promise.reject("NO_FACE_FOUND", "No face detected in the image")
//                     return@launch
//                 }
//                 if (faces.size > 1) {
//                     promise.reject(
//                         "MULTIPLE_FACES",
//                         "Multiple faces detected; provide an image with one face"
//                     )
//                     return@launch
//                 }

//                 val face = faces[0]
//                 val currentLandmarks =
//                     face.allLandmarks.map { landmark ->
//                         Pair(landmark.position.x, landmark.position.y)
//                     }

//                 // Check similarity with provided faceId
//                 val score = calculateLandmarkSimilarity(storedFace.landmarks, currentLandmarks)
//                 val isMatch = score >= threshold

//                 // Validate against all other stored faces to ensure correct ID
//                 val bestMatch = storedFaces.maxByOrNull {
//                     calculateLandmarkSimilarity(it.landmarks, currentLandmarks)
//                 }
//                 val bestScore =
//                     bestMatch?.let { calculateLandmarkSimilarity(it.landmarks, currentLandmarks) }
//                         ?: 0.0

//                 if (bestMatch != null && bestMatch.id != faceId && bestScore >= threshold) {
//                     promise.reject(
//                         "WRONG_ID_MATCH",
//                         "This face matches another stored ID (${bestMatch.id}) instead of $faceId"
//                     )
//                     return@launch
//                 }

//                 val faceData =
//                     WritableNativeMap().apply {
//                         putString("matchedFaceId", storedFace.id)
//                         putString("matchedName", storedFace.name)
//                         putDouble("matchScore", score)
//                         putBoolean("isMatch", isMatch)
//                         val bounds = face.boundingBox
//                         val boundsMap =
//                             WritableNativeMap().apply {
//                                 putInt("left", bounds.left)
//                                 putInt("top", bounds.top)
//                                 putInt("right", bounds.right)
//                                 putInt("bottom", bounds.bottom)
//                             }
//                         putMap("boundingBox", boundsMap)
//                     }

//                 promise.resolve(faceData)
//             } catch (e: Exception) {
//                 Log.e("FaceRecognition", e.message ?: "Error detecting or matching faces", e)
//                 promise.reject("DETECT_FACES_ERROR", e.message)
//             }
//         }
//     }

//     // Landmark similarity calculation
//     private fun calculateLandmarkSimilarity(
//         refLandmarks: List<Pair<Float, Float>>,
//         currLandmarks: List<Pair<Float, Float>>
//     ): Double {
//         if (refLandmarks.size != currLandmarks.size) return 0.0
//         var totalDistance = 0.0
//         refLandmarks.forEachIndexed { index, (refX, refY) ->
//             val (currX, currY) = currLandmarks[index]
//             val dx = (refX - currX).toDouble()
//             val dy = (refY - currY).toDouble()
//             totalDistance += sqrt(dx * dx + dy * dy)
//         }
//         val maxDistance = 1000.0 * refLandmarks.size
//         val normalizedDistance = totalDistance / maxDistance
//         return 1.0 - normalizedDistance.coerceIn(0.0, 1.0)
//     }

//     // Load bitmap from URI
//     private fun loadBitmapFromUri(uriString: String): Bitmap? =
//         try {
//             val uri = Uri.parse(uriString)
//             val inputStream = context.contentResolver.openInputStream(uri)
//             BitmapFactory.decodeStream(inputStream).also { inputStream?.close() }
//         } catch (e: Exception) {
//             Log.e("FaceRecognition", e.message ?: "Load bitmap failed", e)
//             null
//         }

//     private fun loadStoredFaces() {
//         val json = sharedPreferences.getString("stored_faces", null) ?: return
//         val type = object : TypeToken<MutableList<StoredFace>>() {}.type
//         val loadedFaces: MutableList<StoredFace> = gson.fromJson(json, type)
//         storedFaces.clear()
//         storedFaces.addAll(loadedFaces)
//     }

//     private fun saveStoredFaces() {
//         val json = gson.toJson(storedFaces)
//         sharedPreferences.edit().putString("stored_faces", json).apply()
//     }
// }



























package com.rnfacerecognition

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.util.Log
import com.facebook.react.bridge.*
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.face.FaceDetection
import com.google.mlkit.vision.face.FaceDetectorOptions
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await
import kotlin.math.sqrt

// Model for each stored face
data class StoredFace(val id: String, var name: String, var landmarks: List<Pair<Float, Float>>)

class FaceRecognitionModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val context: Context = reactApplicationContext
    private val storedFaces = mutableListOf<StoredFace>()
    private val gson = Gson()
    private val prefs = reactApplicationContext.getSharedPreferences("FaceRecognitionPrefs", Context.MODE_PRIVATE)

    private val faceDetector by lazy {
        val options = FaceDetectorOptions.Builder()
            .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_ALL)
            .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
            .build()
        FaceDetection.getClient(options)
    }

    init {
        loadStoredFaces()
    }

    override fun getName(): String = "FaceRecognition"

    // ✅ 1. Add or update face (camera/gallery)
    @ReactMethod
    fun addFace(imageUri: String, name: String, faceId: String, promise: Promise) {
        CoroutineScope(Dispatchers.IO).launch {
            try {
                if (name.isBlank() || faceId.isBlank()) {
                    promise.reject("INVALID_INPUT", "Name and Face ID cannot be empty")
                    return@launch
                }

                val bitmap = loadBitmapFromUri(imageUri) ?: throw Exception("Unable to load image")
                val image = InputImage.fromBitmap(bitmap, 0)
                val faces = faceDetector.process(image).await()

                if (faces.isEmpty()) {
                    promise.reject("NO_FACE_FOUND", "No face detected in the image")
                    return@launch
                }

                val face = faces[0]
                val landmarks = face.allLandmarks.map { Pair(it.position.x, it.position.y) }

                val existing = storedFaces.find { it.id == faceId }
                if (existing != null) {
                    existing.name = name
                    existing.landmarks = landmarks
                } else {
                    storedFaces.add(StoredFace(faceId, name, landmarks))
                }

                saveStoredFaces()
                promise.resolve("Face saved successfully (ID: $faceId)")
            } catch (e: Exception) {
                Log.e("FaceRecognition", e.message ?: "Error adding face", e)
                promise.reject("ADD_FACE_ERROR", e.message)
            }
        }
    }

    // ✅ 2. List all saved faces
    @ReactMethod
    fun getAllFaces(promise: Promise) {
        try {
            val result = WritableNativeArray()
            storedFaces.forEach { face ->
                WritableNativeMap().apply {
                    putString("id", face.id)
                    putString("name", face.name)
                }.also { result.pushMap(it) }
            }
            promise.resolve(result)
        } catch (e: Exception) {
            Log.e("FaceRecognition", e.message ?: "Error retrieving faces", e)
            promise.reject("GET_ALL_FACES_ERROR", e.message)
        }
    }

    // ✅ 3. Delete specific face
    @ReactMethod
    fun deleteFace(faceId: String, promise: Promise) {
        try {
            val removed = storedFaces.removeIf { it.id == faceId }
            if (removed) {
                saveStoredFaces()
                promise.resolve("Face deleted successfully")
            } else {
                promise.reject("FACE_NOT_FOUND", "No face with ID $faceId")
            }
        } catch (e: Exception) {
            promise.reject("DELETE_FACE_ERROR", e.message)
        }
    }

    // ✅ 4. Check if face exists in model
    @ReactMethod
    fun checkFaceExist(imageUri: String, threshold: Double, promise: Promise) {
        CoroutineScope(Dispatchers.IO).launch {
            try {
                if (storedFaces.isEmpty()) {
                    promise.reject("NO_MODEL", "No stored faces available")
                    return@launch
                }

                val bitmap = loadBitmapFromUri(imageUri) ?: throw Exception("Unable to load image")
                val image = InputImage.fromBitmap(bitmap, 0)
                val faces = faceDetector.process(image).await()

                if (faces.isEmpty()) {
                    promise.reject("NO_FACE_FOUND", "No face detected in the image")
                    return@launch
                }

                val face = faces[0]
                val landmarks = face.allLandmarks.map { Pair(it.position.x, it.position.y) }

                // Compare against all stored faces
                val bestMatch = storedFaces.maxByOrNull {
                    calculateLandmarkSimilarity(it.landmarks, landmarks)
                }
                val bestScore = bestMatch?.let {
                    calculateLandmarkSimilarity(it.landmarks, landmarks)
                } ?: 0.0

                val isMatch = bestScore >= threshold

                val result = WritableNativeMap().apply {
                    putBoolean("exists", isMatch)
                    putDouble("confidence", bestScore)
                    putString("matchedId", bestMatch?.id ?: "")
                    putString("matchedName", bestMatch?.name ?: "")
                }

                promise.resolve(result)
            } catch (e: Exception) {
                Log.e("FaceRecognition", e.message ?: "Error checking face existence", e)
                promise.reject("CHECK_FACE_ERROR", e.message)
            }
        }
    }

    // 🧮 Landmark similarity metric
    private fun calculateLandmarkSimilarity(ref: List<Pair<Float, Float>>, curr: List<Pair<Float, Float>>): Double {
        if (ref.size != curr.size || ref.isEmpty()) return 0.0
        var distance = 0.0
        ref.forEachIndexed { i, (rx, ry) ->
            val (cx, cy) = curr[i]
            val dx = rx - cx
            val dy = ry - cy
            distance += sqrt(dx * dx + dy * dy)
        }
        val maxDist = 1000.0 * ref.size
        return 1.0 - (distance / maxDist).coerceIn(0.0, 1.0)
    }

    // 🖼️ Load bitmap from URI
    private fun loadBitmapFromUri(uriStr: String): Bitmap? = try {
        val uri = Uri.parse(uriStr)
        context.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it) }
    } catch (e: Exception) {
        Log.e("FaceRecognition", e.message ?: "Bitmap load failed", e)
        null
    }

    // 💾 Persistent storage
    private fun loadStoredFaces() {
        try {
            val json = prefs.getString("stored_faces", null) ?: return
            val type = object : TypeToken<MutableList<StoredFace>>() {}.type
            val loaded: MutableList<StoredFace> = gson.fromJson(json, type)
            storedFaces.clear()
            storedFaces.addAll(loaded)
        } catch (e: Exception) {
            Log.e("FaceRecognition", "Error loading stored faces", e)
        }
    }

    private fun saveStoredFaces() {
        try {
            val json = gson.toJson(storedFaces)
            prefs.edit().putString("stored_faces", json).apply()
        } catch (e: Exception) {
            Log.e("FaceRecognition", "Error saving faces", e)
        }
    }
}
