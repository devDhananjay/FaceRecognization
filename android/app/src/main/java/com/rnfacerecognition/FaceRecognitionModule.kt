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
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.face.FaceDetection
import com.google.mlkit.vision.face.FaceDetectorOptions
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await
import org.tensorflow.lite.Interpreter
import java.io.FileInputStream
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.nio.MappedByteBuffer
import java.nio.channels.FileChannel
import kotlin.math.sqrt

/**
 * Enhanced Offline Face Recognition with FaceNet (512-dim embeddings)
 * Uses TensorFlow Lite - Completely offline and accurate
 */

// Model for storing face with embeddings (more accurate than landmarks)
data class StoredFace(
    val id: String,
    var name: String,
    var embedding: FloatArray // 512-dimensional FaceNet embedding
) {
    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (javaClass != other?.javaClass) return false
        other as StoredFace
        return id == other.id
    }
    override fun hashCode(): Int = id.hashCode()
}

class FaceRecognitionModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val context: Context = reactApplicationContext
    private val storedFaces = mutableListOf<StoredFace>()
    private val gson = Gson()
    private val prefs = reactApplicationContext.getSharedPreferences("FaceRecognitionPrefs", Context.MODE_PRIVATE)

    private val faceDetector by lazy {
        val options = FaceDetectorOptions.Builder()
            .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_FAST)
            .setLandmarkMode(FaceDetectorOptions.LANDMARK_MODE_NONE)
            .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_NONE)
            .setMinFaceSize(0.15f)
            .build()
        FaceDetection.getClient(options)
    }

    // TensorFlow Lite Interpreter for FaceNet (Offline AI Model)
    private val tfliteInterpreter: Interpreter by lazy {
        val modelBuffer = loadModelFile("face_net_512.tflite")
        val options = Interpreter.Options().apply {
            setNumThreads(4) // Multi-threaded for better performance
        }
        Interpreter(modelBuffer, options)
    }

    companion object {
        private const val INPUT_SIZE = 160 // FaceNet input: 160x160
        private const val EMBEDDING_SIZE = 512 // FaceNet output: 512 dimensions
        private const val TAG = "FaceRecognition"
    }

    init {
        loadStoredFaces()
    }

    override fun getName(): String = "FaceRecognition"

    // ✅ 1. Add or update face using FaceNet embeddings (512-dim)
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

                if (faces.size > 1) {
                    promise.reject("MULTIPLE_FACES", "Multiple faces detected. Please use single face image")
                    return@launch
                }

                val face = faces[0]
                
                // Crop face from image
                val faceBitmap = cropFaceBitmap(bitmap, face.boundingBox)
                
                // Get 512-dimensional embedding using FaceNet (Offline AI)
                val embedding = getFaceEmbedding(faceBitmap)

                val existing = storedFaces.find { it.id == faceId }
                if (existing != null) {
                    existing.name = name
                    existing.embedding = embedding
                    Log.d(TAG, "Updated face: $faceId")
                } else {
                    storedFaces.add(StoredFace(faceId, name, embedding))
                    Log.d(TAG, "Added new face: $faceId")
                }

                saveStoredFaces()
                promise.resolve("✅ Face saved successfully (ID: $faceId)")
            } catch (e: Exception) {
                Log.e(TAG, "Error adding face", e)
                promise.reject("ADD_FACE_ERROR", e.message)
            }
        }
    }

    // ✅ NEW: Scan folder and upload ALL images (10k+ support!)
    @ReactMethod
    fun scanAndUploadFolder(folderPath: String, personName: String, personId: String, promise: Promise) {
        CoroutineScope(Dispatchers.IO).launch {
            try {
                Log.d(TAG, "📁 Scanning folder: $folderPath")
                
                val folder = java.io.File(folderPath)
                if (!folder.exists() || !folder.isDirectory) {
                    promise.reject("FOLDER_NOT_FOUND", "Folder not found: $folderPath\n\nMake sure you created 'FaceRecognitionImages' folder in Downloads!")
                    return@launch
                }

                // Find all image files recursively
                val imageFiles = folder.walkTopDown()
                    .filter { it.isFile }
                    .filter { file ->
                        val ext = file.extension.lowercase()
                        ext in listOf("jpg", "jpeg", "png", "webp")
                    }
                    .toList()

                if (imageFiles.isEmpty()) {
                    promise.reject("NO_IMAGES", "No images found in folder: $folderPath")
                    return@launch
                }

                Log.d(TAG, "✅ Found ${imageFiles.size} images in folder")
                
                // Convert File paths to file:// URIs
                val imageUris = imageFiles.map { "file://${it.absolutePath}" }
                
                // Use existing batch upload logic
                processBatchUpload(imageUris, personName, personId, promise)

            } catch (e: Exception) {
                Log.e(TAG, "❌ Folder scan error", e)
                promise.reject("SCAN_ERROR", e.message ?: "Failed to scan folder")
            }
        }
    }

    // ✅ NEW: Batch upload multiple faces (10k+ images support)
    @ReactMethod
    fun addMultipleFaces(imageUrisArray: ReadableArray, personName: String, personId: String, promise: Promise) {
        CoroutineScope(Dispatchers.IO).launch {
            try {
                if (personName.isBlank() || personId.isBlank()) {
                    promise.reject("INVALID_INPUT", "Name and Person ID cannot be empty")
                    return@launch
                }

                val imageUris = mutableListOf<String>()
                for (i in 0 until imageUrisArray.size()) {
                    imageUrisArray.getString(i)?.let { imageUris.add(it) }
                }
                
                processBatchUpload(imageUris, personName, personId, promise)
            } catch (e: Exception) {
                Log.e(TAG, "❌ Batch upload error", e)
                promise.reject("BATCH_UPLOAD_ERROR", e.message ?: "Failed to upload")
            }
        }
    }

    // ✅ Shared batch upload logic
    private suspend fun processBatchUpload(imageUris: List<String>, personName: String, personId: String, promise: Promise) {
        try {
            if (personName.isBlank() || personId.isBlank()) {
                promise.reject("INVALID_INPUT", "Name and Person ID cannot be empty")
                return
            }

            if (imageUris.isEmpty()) {
                promise.reject("NO_IMAGES", "No images provided")
                return
            }

            val totalImages = imageUris.size
            var successCount = 0
            var failedCount = 0
            var skippedCount = 0
            val failedImages = mutableListOf<String>()
            val successfulImageUris = mutableListOf<String>() // Track successful URIs

            Log.d(TAG, "Starting batch upload: $totalImages images for person: $personName")
            
            // Send start event
            sendProgressEvent(0, totalImages, "Starting upload...")

            imageUris.forEachIndexed { index, imageUri ->
                try {
                    val bitmap = loadBitmapFromUri(imageUri)
                    if (bitmap == null) {
                        failedCount++
                        failedImages.add("Image ${index + 1}: Failed to load")
                        sendProgressEvent(index + 1, totalImages, "Image ${index + 1}: Failed to load")
                        return@forEachIndexed
                    }

                    val image = InputImage.fromBitmap(bitmap, 0)
                    val faces = faceDetector.process(image).await()

                    when {
                        faces.isEmpty() -> {
                            skippedCount++
                            Log.d(TAG, "Image ${index + 1}: No face detected")
                            sendProgressEvent(index + 1, totalImages, "Image ${index + 1}: No face detected")
                        }
                        faces.size > 1 -> {
                            skippedCount++
                            Log.d(TAG, "Image ${index + 1}: Multiple faces detected")
                            sendProgressEvent(index + 1, totalImages, "Image ${index + 1}: Multiple faces detected")
                        }
                        else -> {
                            val face = faces[0]
                            val faceBitmap = cropFaceBitmap(bitmap, face.boundingBox)
                            val embedding = getFaceEmbedding(faceBitmap)

                            // Use personId + image index as unique face ID
                            val uniqueFaceId = "${personId}_img_${index + 1}"
                            
                            val existing = storedFaces.find { it.id == uniqueFaceId }
                            if (existing != null) {
                                existing.name = personName
                                existing.embedding = embedding
                            } else {
                                storedFaces.add(StoredFace(uniqueFaceId, personName, embedding))
                            }

                            successCount++
                            successfulImageUris.add(imageUri) // Track this successful URI
                            Log.d(TAG, "Image ${index + 1}: Processed successfully")
                            sendProgressEvent(index + 1, totalImages, "Processed ${index + 1}/$totalImages")
                        }
                    }

                    // Save every 50 images to prevent data loss
                    if ((index + 1) % 50 == 0) {
                        saveStoredFaces()
                        Log.d(TAG, "Auto-saved after ${index + 1} images")
                    }

                } catch (e: Exception) {
                    failedCount++
                    failedImages.add("Image ${index + 1}: ${e.message}")
                    Log.e(TAG, "Error processing image ${index + 1}", e)
                    sendProgressEvent(index + 1, totalImages, "Image ${index + 1}: Error - ${e.message}")
                }
            }

            // Final save
            saveStoredFaces()

            // Convert successful URIs to WritableArray
            val successfulUrisArray = WritableNativeArray()
            successfulImageUris.forEach { uri ->
                successfulUrisArray.pushString(uri)
            }

            val resultMap = WritableNativeMap().apply {
                putInt("total", totalImages)
                putInt("success", successCount)
                putInt("skipped", skippedCount)
                putInt("failed", failedCount)
                putArray("successfulUris", successfulUrisArray) // Add successful URIs
                putString("message", "✅ Upload complete! Success: $successCount, Skipped: $skippedCount, Failed: $failedCount")
            }

            Log.d(TAG, "Batch upload complete: Success=$successCount, Skipped=$skippedCount, Failed=$failedCount, Successful URIs: ${successfulImageUris.size}")
            promise.resolve(resultMap)

        } catch (e: Exception) {
            Log.e(TAG, "Error in batch upload", e)
            promise.reject("BATCH_UPLOAD_ERROR", e.message)
        }
    }

    // Send progress event to React Native
    private fun sendProgressEvent(current: Int, total: Int, message: String) {
        try {
            val params = WritableNativeMap().apply {
                putInt("current", current)
                putInt("total", total)
                putDouble("progress", if (total > 0) (current.toDouble() / total.toDouble()) * 100 else 0.0)
                putString("message", message)
            }
            
            reactApplicationContext
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                .emit("onFaceUploadProgress", params)
        } catch (e: Exception) {
            Log.e(TAG, "Error sending progress event", e)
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

    // ✅ 3.5. Clear all faces (Delete All functionality)
    @ReactMethod
    fun clearAllFaces(promise: Promise) {
        try {
            val totalCount = storedFaces.size
            storedFaces.clear()
            saveStoredFaces()
            Log.d(TAG, "Cleared all $totalCount faces")
            promise.resolve("✅ Successfully cleared all $totalCount faces")
        } catch (e: Exception) {
            Log.e(TAG, "Error clearing all faces", e)
            promise.reject("CLEAR_ALL_ERROR", e.message)
        }
    }

    // ✅ 4. Check if face exists using FaceNet + Cosine Similarity (Accurate!)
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
                
                // Crop face from image
                val faceBitmap = cropFaceBitmap(bitmap, face.boundingBox)
                
                // Get 512-dimensional embedding using FaceNet
                val embedding = getFaceEmbedding(faceBitmap)

                // Find best match using cosine similarity
                var bestMatch: StoredFace? = null
                var bestSimilarity = 0.0

                storedFaces.forEach { storedFace ->
                    val similarity = cosineSimilarity(embedding, storedFace.embedding)
                    if (similarity > bestSimilarity) {
                        bestSimilarity = similarity
                        bestMatch = storedFace
                    }
                }

                val isMatch = bestSimilarity >= threshold

                Log.d(TAG, "Best match: ${bestMatch?.name}, Similarity: ${(bestSimilarity * 100).toInt()}%")

                val result = WritableNativeMap().apply {
                    putBoolean("exists", isMatch)
                    putDouble("confidence", bestSimilarity)
                    putString("matchedId", if (isMatch) bestMatch?.id ?: "" else "")
                    putString("matchedName", if (isMatch) bestMatch?.name ?: "" else "")
                }

                promise.resolve(result)
            } catch (e: Exception) {
                Log.e(TAG, "Error checking face existence", e)
                promise.reject("CHECK_FACE_ERROR", e.message)
            }
        }
    }

    // 🧠 Get 512-dimensional face embedding using FaceNet (Offline AI Model)
    private fun getFaceEmbedding(faceBitmap: Bitmap): FloatArray {
        // Resize to 160x160 (FaceNet input size)
        val resizedBitmap = Bitmap.createScaledBitmap(faceBitmap, INPUT_SIZE, INPUT_SIZE, true)

        // Prepare input buffer
        val inputBuffer = ByteBuffer.allocateDirect(4 * INPUT_SIZE * INPUT_SIZE * 3).apply {
            order(ByteOrder.nativeOrder())
        }

        // Normalize pixel values to [-1, 1] (FaceNet preprocessing)
        val pixels = IntArray(INPUT_SIZE * INPUT_SIZE)
        resizedBitmap.getPixels(pixels, 0, INPUT_SIZE, 0, 0, INPUT_SIZE, INPUT_SIZE)

        for (pixel in pixels) {
            val r = ((pixel shr 16 and 0xFF) - 127.5f) / 127.5f
            val g = ((pixel shr 8 and 0xFF) - 127.5f) / 127.5f
            val b = ((pixel and 0xFF) - 127.5f) / 127.5f

            inputBuffer.putFloat(r)
            inputBuffer.putFloat(g)
            inputBuffer.putFloat(b)
        }

        // Run TensorFlow Lite inference
        val outputBuffer = Array(1) { FloatArray(EMBEDDING_SIZE) }
        tfliteInterpreter.run(inputBuffer, outputBuffer)

        // L2 normalization for better comparison
        val embedding = outputBuffer[0]
        val norm = sqrt(embedding.map { it * it }.sum())
        return embedding.map { it / norm }.toFloatArray()
    }

    // 📐 Cosine Similarity (0 to 1, higher = more similar)
    private fun cosineSimilarity(a: FloatArray, b: FloatArray): Double {
        if (a.size != b.size) return 0.0

        var dotProduct = 0.0
        var normA = 0.0
        var normB = 0.0

        for (i in a.indices) {
            dotProduct += a[i] * b[i]
            normA += a[i] * a[i]
            normB += b[i] * b[i]
        }

        return if (normA == 0.0 || normB == 0.0) {
            0.0
        } else {
            (dotProduct / (sqrt(normA) * sqrt(normB))).coerceIn(0.0, 1.0)
        }
    }

    // 🖼️ Crop face with padding
    private fun cropFaceBitmap(bitmap: Bitmap, boundingBox: android.graphics.Rect): Bitmap {
        // Add 20% padding for better context
        val padding = 0.2f
        val width = boundingBox.width()
        val height = boundingBox.height()
        val paddingX = (width * padding).toInt()
        val paddingY = (height * padding).toInt()

        val left = (boundingBox.left - paddingX).coerceAtLeast(0)
        val top = (boundingBox.top - paddingY).coerceAtLeast(0)
        val right = (boundingBox.right + paddingX).coerceAtMost(bitmap.width)
        val bottom = (boundingBox.bottom + paddingY).coerceAtMost(bitmap.height)

        val cropWidth = right - left
        val cropHeight = bottom - top

        return Bitmap.createBitmap(bitmap, left, top, cropWidth, cropHeight)
    }

    // 📁 Load TensorFlow Lite model from assets (Offline)
    private fun loadModelFile(modelName: String): MappedByteBuffer {
        val fileDescriptor = context.assets.openFd(modelName)
        val inputStream = FileInputStream(fileDescriptor.fileDescriptor)
        val fileChannel = inputStream.channel
        val startOffset = fileDescriptor.startOffset
        val declaredLength = fileDescriptor.declaredLength
        return fileChannel.map(FileChannel.MapMode.READ_ONLY, startOffset, declaredLength)
    }

    // 🖼️ Load bitmap from URI
    private fun loadBitmapFromUri(uriStr: String): Bitmap? = try {
        val uri = Uri.parse(uriStr)
        context.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it) }
    } catch (e: Exception) {
        Log.e("FaceRecognition", e.message ?: "Bitmap load failed", e)
        null
    }

    // 💾 Save faces with embeddings to SharedPreferences (Persistent & Offline)
    private fun saveStoredFaces() {
        try {
            val faceDataList = storedFaces.map {
                mapOf(
                    "id" to it.id,
                    "name" to it.name,
                    "embedding" to it.embedding.toList() // Convert FloatArray to List for JSON
                )
            }
            val json = gson.toJson(faceDataList)
            prefs.edit().putString("stored_faces", json).apply()
            Log.d(TAG, "✅ Saved ${storedFaces.size} faces with embeddings")
        } catch (e: Exception) {
            Log.e(TAG, "Error saving faces", e)
        }
    }

    // 💾 Load faces with embeddings from SharedPreferences
    private fun loadStoredFaces() {
        try {
            val json = prefs.getString("stored_faces", null) ?: return
            val type = object : TypeToken<List<Map<String, Any>>>() {}.type
            val faceDataList: List<Map<String, Any>> = gson.fromJson(json, type)

            storedFaces.clear()
            faceDataList.forEach { data ->
                val id = data["id"] as String
                val name = data["name"] as String
                val embeddingList = data["embedding"] as List<*>
                val embedding = embeddingList.map { (it as Double).toFloat() }.toFloatArray()

                storedFaces.add(StoredFace(id, name, embedding))
            }
            Log.d(TAG, "✅ Loaded ${storedFaces.size} faces with embeddings")
        } catch (e: Exception) {
            Log.e(TAG, "Error loading stored faces", e)
        }
    }

    // Clean up TensorFlow Lite interpreter when module is destroyed
    override fun onCatalystInstanceDestroy() {
        super.onCatalystInstanceDestroy()
        try {
            tfliteInterpreter.close()
            Log.d(TAG, "TFLite interpreter closed")
        } catch (e: Exception) {
            Log.e(TAG, "Error closing TFLite interpreter", e)
        }
    }
}
