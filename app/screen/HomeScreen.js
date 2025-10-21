import React, { useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';

const HomeScreen = () => {
  const webViewRef = useRef(null);

  const pdfUrl =
    'https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf';

  const viewerUrl = `https://mozilla.github.io/pdf.js/web/viewer.html?file=${encodeURIComponent(
    pdfUrl
  )}#toolbar=0`;

  const goToPrevPage = () => {
    webViewRef.current?.injectJavaScript(`
      if (PDFViewerApplication.page > 1) {
        PDFViewerApplication.page--;
      }
      true;
    `);
  };

  const goToNextPage = () => {
    webViewRef.current?.injectJavaScript(`
      if (PDFViewerApplication.page < PDFViewerApplication.pagesCount) {
        PDFViewerApplication.page++;
      }
      true;
    `);
  };

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri: viewerUrl }}
        style={styles.webview}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        allowsInlineMediaPlayback={true}
        mixedContentMode="always"
        onLoadEnd={() => {
          webViewRef.current?.injectJavaScript(`
            document.getElementById('toolbarView').style.display = 'none';
            document.getElementById('sidebarContainer').style.display = 'none';
            true;
          `);
        }}
      />

      {/* Left side button */}
      <TouchableOpacity 
        onPress={goToPrevPage} 
        style={[styles.sideButton, styles.leftButton]}
      >
        <Text style={styles.sideButtonText}>←</Text>
      </TouchableOpacity>

      {/* Right side button */}
      <TouchableOpacity 
        onPress={goToNextPage} 
        style={[styles.sideButton, styles.rightButton]}
      >
        <Text style={styles.sideButtonText}> →</Text>
      </TouchableOpacity>
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 30 : 50,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
    width,
  },
  // Side buttons
  sideButton: {
    position: 'absolute',
    bottom: height * 0.45, // Middle vertically
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0, 122, 255, 0.9)',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  leftButton: {
    left: 10,
  },
  rightButton: {
    right: 10,
  },
  sideButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;