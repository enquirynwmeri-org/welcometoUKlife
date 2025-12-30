import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  Share,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';

interface DocumentItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
  link?: string;
  linkType?: 'drive' | 'local' | 'url';
  notes?: string;
  expiryDate?: string;
}

const defaultDocuments: DocumentItem[] = [
  // Immigration
  { id: 'doc-1', name: 'Passport', category: 'Immigration', checked: false },
  { id: 'doc-2', name: 'Visa / BRP Card', category: 'Immigration', checked: false },
  { id: 'doc-3', name: 'CAS Letter (Students)', category: 'Immigration', checked: false },
  { id: 'doc-4', name: 'TB Test Certificate', category: 'Immigration', checked: false },
  // Identity
  { id: 'doc-5', name: 'Birth Certificate', category: 'Identity', checked: false },
  { id: 'doc-6', name: 'National ID Card', category: 'Identity', checked: false },
  { id: 'doc-7', name: 'Marriage Certificate', category: 'Identity', checked: false },
  // Education
  { id: 'doc-8', name: 'Degree Certificates', category: 'Education', checked: false },
  { id: 'doc-9', name: 'Transcripts', category: 'Education', checked: false },
  { id: 'doc-10', name: 'IELTS / English Test', category: 'Education', checked: false },
  // Employment
  { id: 'doc-11', name: 'CV / Resume', category: 'Employment', checked: false },
  { id: 'doc-12', name: 'Reference Letters', category: 'Employment', checked: false },
  { id: 'doc-13', name: 'Employment Contract', category: 'Employment', checked: false },
  { id: 'doc-14', name: 'P45 / P60', category: 'Employment', checked: false },
  // Financial
  { id: 'doc-15', name: 'Bank Statements', category: 'Financial', checked: false },
  { id: 'doc-16', name: 'Proof of Funds', category: 'Financial', checked: false },
  { id: 'doc-17', name: 'Sponsorship Letter', category: 'Financial', checked: false },
  // Housing
  { id: 'doc-18', name: 'Tenancy Agreement', category: 'Housing', checked: false },
  { id: 'doc-19', name: 'Proof of Address', category: 'Housing', checked: false },
  // Healthcare
  { id: 'doc-20', name: 'NHS Number', category: 'Healthcare', checked: false },
  { id: 'doc-21', name: 'GP Registration', category: 'Healthcare', checked: false },
  { id: 'doc-22', name: 'Vaccination Records', category: 'Healthcare', checked: false },
  // Driving
  { id: 'doc-23', name: 'Driving Licence', category: 'Driving', checked: false },
  { id: 'doc-24', name: 'Car Insurance', category: 'Driving', checked: false },
  { id: 'doc-25', name: 'MOT Certificate', category: 'Driving', checked: false },
  // Other
  { id: 'doc-26', name: 'Police Clearance', category: 'Other', checked: false },
  { id: 'doc-27', name: 'NI Number Letter', category: 'Other', checked: false },
];

const categories = ['Immigration', 'Identity', 'Education', 'Employment', 'Financial', 'Housing', 'Healthcare', 'Driving', 'Other'];

const categoryColors: Record<string, string> = {
  'Immigration': '#3B82F6',
  'Identity': '#8B5CF6',
  'Education': '#F59E0B',
  'Employment': '#10B981',
  'Financial': '#EC4899',
  'Housing': '#06B6D4',
  'Healthcare': '#EF4444',
  'Driving': '#84CC16',
  'Other': '#64748B',
};

export default function DocumentsScreen() {
  const [documents, setDocuments] = useState<DocumentItem[]>(defaultDocuments);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [linkUrl, setLinkUrl] = useState('');

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const stored = await AsyncStorage.getItem('user_documents');
      if (stored) {
        setDocuments(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading documents:', error);
    }
  };

  const saveDocuments = async (docs: DocumentItem[]) => {
    try {
      await AsyncStorage.setItem('user_documents', JSON.stringify(docs));
      setDocuments(docs);
    } catch (error) {
      console.error('Error saving documents:', error);
    }
  };

  const toggleDocument = (id: string) => {
    const updated = documents.map(doc =>
      doc.id === id ? { ...doc, checked: !doc.checked } : doc
    );
    saveDocuments(updated);
  };

  const openLinkModal = (doc: DocumentItem) => {
    setSelectedDoc(doc);
    setLinkUrl(doc.link || '');
    setShowLinkModal(true);
  };

  const saveLink = () => {
    if (selectedDoc) {
      const updated = documents.map(doc =>
        doc.id === selectedDoc.id 
          ? { ...doc, link: linkUrl, linkType: 'url' as const } 
          : doc
      );
      saveDocuments(updated);
      setShowLinkModal(false);
      setLinkUrl('');
    }
  };

  const pickLocalFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });
      
      if (!result.canceled && result.assets && result.assets[0]) {
        const file = result.assets[0];
        if (selectedDoc) {
          const updated = documents.map(doc =>
            doc.id === selectedDoc.id 
              ? { ...doc, link: file.uri, linkType: 'local' as const, notes: file.name } 
              : doc
          );
          saveDocuments(updated);
          setShowLinkModal(false);
          Alert.alert('Success', `Linked: ${file.name}`);
        }
      }
    } catch (error) {
      console.error('Error picking document:', error);
    }
  };

  const openDocument = (doc: DocumentItem) => {
    if (doc.link) {
      Linking.openURL(doc.link);
    }
  };

  const getProgress = () => {
    const checked = documents.filter(d => d.checked).length;
    return { checked, total: documents.length, percent: Math.round((checked / documents.length) * 100) };
  };

  const shareViaWhatsApp = async () => {
    const checkedDocs = documents.filter(d => d.checked);
    const uncheckedDocs = documents.filter(d => !d.checked);
    
    let message = `📋 *My UK Documents Checklist*\n\n`;
    message += `✅ *Completed (${checkedDocs.length}/${documents.length}):*\n`;
    checkedDocs.forEach(d => {
      message += `• ${d.name}${d.link ? ' 📎' : ''}\n`;
    });
    
    if (uncheckedDocs.length > 0) {
      message += `\n⏳ *Pending (${uncheckedDocs.length}):*\n`;
      uncheckedDocs.slice(0, 10).forEach(d => {
        message += `• ${d.name}\n`;
      });
      if (uncheckedDocs.length > 10) {
        message += `... and ${uncheckedDocs.length - 10} more\n`;
      }
    }
    
    message += `\n_Shared from UK Newcomer Guide_`;
    
    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}`;
    Linking.openURL(whatsappUrl).catch(() => {
      Alert.alert('Error', 'WhatsApp is not installed');
    });
  };

  const shareViaEmail = async () => {
    const checkedDocs = documents.filter(d => d.checked);
    const uncheckedDocs = documents.filter(d => !d.checked);
    
    let body = `My UK Documents Checklist\n\n`;
    body += `Completed (${checkedDocs.length}/${documents.length}):\n`;
    checkedDocs.forEach(d => {
      body += `✓ ${d.name}${d.link ? ` - Link: ${d.link}` : ''}\n`;
    });
    
    if (uncheckedDocs.length > 0) {
      body += `\nPending (${uncheckedDocs.length}):\n`;
      uncheckedDocs.forEach(d => {
        body += `○ ${d.name}\n`;
      });
    }
    
    const emailUrl = `mailto:?subject=My UK Documents Checklist&body=${encodeURIComponent(body)}`;
    Linking.openURL(emailUrl);
  };

  const shareNative = async () => {
    const checkedDocs = documents.filter(d => d.checked);
    const progress = getProgress();
    
    let message = `📋 My UK Documents Checklist\n\n`;
    message += `Progress: ${progress.checked}/${progress.total} (${progress.percent}%)\n\n`;
    message += `Completed:\n`;
    checkedDocs.forEach(d => {
      message += `✓ ${d.name}\n`;
    });
    
    try {
      await Share.share({ message });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const progress = getProgress();
  const filteredDocs = selectedCategory 
    ? documents.filter(d => d.category === selectedCategory)
    : documents;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Documents</Text>
        <View style={styles.shareButtons}>
          <TouchableOpacity style={styles.shareBtn} onPress={shareViaWhatsApp}>
            <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareBtn} onPress={shareViaEmail}>
            <Ionicons name="mail" size={20} color="#3B82F6" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareBtn} onPress={shareNative}>
            <Ionicons name="share-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressSection}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>{progress.checked} of {progress.total} documents</Text>
          <Text style={styles.progressPercent}>{progress.percent}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress.percent}%` }]} />
        </View>
      </View>

      {/* Category Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        <TouchableOpacity
          style={[styles.categoryChip, !selectedCategory && styles.categoryChipActive]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text style={[styles.categoryText, !selectedCategory && styles.categoryTextActive]}>All</Text>
        </TouchableOpacity>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryChip,
              selectedCategory === cat && { backgroundColor: `${categoryColors[cat]}30`, borderColor: categoryColors[cat] },
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === cat && { color: categoryColors[cat] },
            ]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Document List */}
      <ScrollView style={styles.docList} showsVerticalScrollIndicator={false}>
        {filteredDocs.map(doc => (
          <View key={doc.id} style={styles.docItem}>
            <TouchableOpacity
              style={[styles.checkbox, doc.checked && styles.checkboxChecked]}
              onPress={() => toggleDocument(doc.id)}
            >
              {doc.checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
            </TouchableOpacity>
            
            <View style={styles.docInfo}>
              <Text style={[styles.docName, doc.checked && styles.docNameChecked]}>
                {doc.name}
              </Text>
              <View style={styles.docMeta}>
                <View style={[styles.categoryBadge, { backgroundColor: `${categoryColors[doc.category]}20` }]}>
                  <Text style={[styles.categoryBadgeText, { color: categoryColors[doc.category] }]}>
                    {doc.category}
                  </Text>
                </View>
                {doc.link && (
                  <TouchableOpacity onPress={() => openDocument(doc)} style={styles.linkBadge}>
                    <Ionicons name="link" size={12} color="#3B82F6" />
                    <Text style={styles.linkBadgeText}>Linked</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <TouchableOpacity
              style={styles.attachBtn}
              onPress={() => openLinkModal(doc)}
            >
              <Ionicons name={doc.link ? "document-attach" : "attach"} size={20} color={doc.link ? "#10B981" : "#64748B"} />
            </TouchableOpacity>
          </View>
        ))}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Link Modal */}
      <Modal visible={showLinkModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Link Document</Text>
            <Text style={styles.modalSubtitle}>{selectedDoc?.name}</Text>

            {/* Cloud Drive Options */}
            <Text style={styles.optionLabel}>From Cloud Drive:</Text>
            <View style={styles.driveOptions}>
              <TouchableOpacity
                style={styles.driveBtn}
                onPress={() => {
                  setLinkUrl('https://drive.google.com');
                  Linking.openURL('https://drive.google.com');
                }}
              >
                <Ionicons name="logo-google" size={24} color="#4285F4" />
                <Text style={styles.driveBtnText}>Google Drive</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.driveBtn}
                onPress={() => {
                  setLinkUrl('https://www.icloud.com');
                  Linking.openURL('https://www.icloud.com');
                }}
              >
                <Ionicons name="cloud" size={24} color="#3693F3" />
                <Text style={styles.driveBtnText}>iCloud</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.driveBtn}
                onPress={() => {
                  setLinkUrl('https://onedrive.live.com');
                  Linking.openURL('https://onedrive.live.com');
                }}
              >
                <Ionicons name="cloud-outline" size={24} color="#0078D4" />
                <Text style={styles.driveBtnText}>OneDrive</Text>
              </TouchableOpacity>
            </View>

            {/* Local File */}
            <Text style={styles.optionLabel}>From Device:</Text>
            <TouchableOpacity style={styles.localFileBtn} onPress={pickLocalFile}>
              <Ionicons name="folder-open" size={24} color="#F59E0B" />
              <Text style={styles.localFileBtnText}>Choose from Files</Text>
            </TouchableOpacity>

            {/* Paste Link */}
            <Text style={styles.optionLabel}>Or paste link:</Text>
            <TextInput
              style={styles.linkInput}
              value={linkUrl}
              onChangeText={setLinkUrl}
              placeholder="https://drive.google.com/file/..."
              placeholderTextColor="#64748B"
              autoCapitalize="none"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowLinkModal(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveBtn}
                onPress={saveLink}
              >
                <Text style={styles.saveBtnText}>Save Link</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1628',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  shareButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  shareBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressSection: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    color: '#94A3B8',
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 3,
  },
  categoryScroll: {
    paddingHorizontal: 16,
    marginBottom: 12,
    maxHeight: 44,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  categoryChipActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 13,
    color: '#94A3B8',
  },
  categoryTextActive: {
    color: '#3B82F6',
  },
  docList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  docItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#64748B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  docInfo: {
    flex: 1,
  },
  docName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  docNameChecked: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
  docMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '500',
  },
  linkBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  linkBadgeText: {
    fontSize: 10,
    color: '#3B82F6',
  },
  attachBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomPadding: {
    height: 30,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1a2744',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  optionLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#94A3B8',
    marginTop: 12,
    marginBottom: 10,
  },
  driveOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 12,
  },
  driveBtn: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    gap: 8,
  },
  driveBtnText: {
    fontSize: 11,
    color: '#FFFFFF',
  },
  localFileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: 12,
    gap: 10,
  },
  localFileBtnText: {
    fontSize: 14,
    color: '#F59E0B',
    fontWeight: '500',
  },
  linkInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#FFFFFF',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  cancelBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 15,
    color: '#94A3B8',
    fontWeight: '500',
  },
  saveBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
