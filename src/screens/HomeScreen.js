import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Dimensions,
  StatusBar,
  TextInput,
} from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = (width - 50) / 2;

const categories = [
  { id: 1, name: 'Plumbing', emoji: '🔧' },
  { id: 2, name: 'Cleaning', emoji: '🧹' },
  { id: 3, name: 'Restaurants', emoji: '🍽️' },
  { id: 4, name: 'Health Care', emoji: '🏥' },
  { id: 5, name: 'Electrician', emoji: '⚡' },
  { id: 6, name: 'Home Repair', emoji: '🔨' },
  { id: 7, name: 'Delivery', emoji: '🚗' },
  { id: 8, name: 'Laundry', emoji: '👔' },
];

const featuredServices = [
  { id: 1, name: 'Quick Plumbing Services', category: 'Plumbing', rating: 4.8, reviews: 124, price: '$50/hr', color: '#EDE9FE' },
  { id: 2, name: 'Sparky Electric', category: 'Electrician', rating: 4.9, reviews: 89, price: '$60/hr', color: '#FEF3C7' },
  { id: 3, name: 'Clean Sweep', category: 'Cleaning', rating: 4.7, reviews: 156, price: '$30/hr', color: '#DBEAFE' },
  { id: 4, name: 'Healthy Care Clinic', category: 'Health Care', rating: 4.6, reviews: 234, price: '$80/hr', color: '#D1FAE5' },
  { id: 5, name: 'FixIt Home Services', category: 'Home Repair', rating: 4.8, reviews: 98, price: '$45/hr', color: '#FCE7F3' },
  { id: 6, name: 'Fast Delivery', category: 'Delivery', rating: 4.5, reviews: 345, price: '$5/delivery', color: '#FEE2E2' },
];

const topRatedServices = [
  { id: 10, name: 'Premium Plumbing', category: 'Plumbing', rating: 5.0, reviews: 234, price: '$75/hr', color: '#EDE9FE' },
  { id: 11, name: 'Elite Electric', category: 'Electrician', rating: 4.9, reviews: 156, price: '$85/hr', color: '#FEF3C7' },
  { id: 12, name: 'Luxury Cleaning', category: 'Cleaning', rating: 4.8, reviews: 289, price: '$45/hr', color: '#DBEAFE' },
  { id: 13, name: 'VIP Health Care', category: 'Health Care', rating: 4.9, reviews: 178, price: '$120/hr', color: '#D1FAE5' },
  { id: 14, name: 'Master Repair', category: 'Home Repair', rating: 4.7, reviews: 245, price: '$65/hr', color: '#FCE7F3' },
  { id: 15, name: 'Express Delivery', category: 'Delivery', rating: 4.6, reviews: 412, price: '$8/delivery', color: '#FEE2E2' },
  { id: 16, name: 'Premium Laundry', category: 'Laundry', rating: 4.8, reviews: 321, price: '$25/lb', color: '#E0E7FF' },
  { id: 17, name: 'Gourmet Restaurants', category: 'Restaurants', rating: 4.7, reviews: 567, price: '$$', color: '#FEF9C3' },
];

function ServiceCard({ service, compact = false }) {
  return (
    <TouchableOpacity style={[styles.serviceCard, compact && { width: cardWidth }]} activeOpacity={0.8}>
      <View style={[styles.serviceImagePlaceholder, { backgroundColor: service.color }]}>
        <Text style={styles.serviceEmoji}>{service.category === 'Plumbing' ? '🔧' : service.category === 'Electrician' ? '⚡' : service.category === 'Cleaning' ? '🧹' : service.category === 'Health Care' ? '🏥' : service.category === 'Home Repair' ? '🔨' : service.category === 'Delivery' ? '🚗' : service.category === 'Laundry' ? '👔' : '🍽️'}</Text>
      </View>
      <View style={styles.serviceInfo}>
        <Text style={styles.serviceName} numberOfLines={1}>{service.name}</Text>
        <Text style={styles.serviceCategory}>{service.category}</Text>
        <View style={styles.serviceRating}>
          <Text style={styles.starIcon}>⭐</Text>
          <Text style={styles.serviceRatingText}>{service.rating} ({service.reviews})</Text>
        </View>
        <Text style={styles.servicePrice}>{service.price}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#7C3AED" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroLogo}>Servio</Text>
          <Text style={styles.heroTitle}>Find Local Services{'\n'}Near You</Text>
          <Text style={styles.heroSubtitle}>
            Discover trusted local professionals for plumbing, cleaning, restaurants, health care, and more.
          </Text>
          <View style={styles.searchBar}>
            <Text style={styles.searchIconText}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="What service do you need?"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Browse Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Browse Categories</Text>
          <Text style={styles.sectionSubtitle}>Find exactly what you need</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            {categories.map((cat) => (
              <TouchableOpacity key={cat.id} style={styles.categoryChip} activeOpacity={0.7}>
                <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
                <Text style={styles.categoryText}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Services */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.sectionTitle}>Featured Services</Text>
              <Text style={styles.sectionSubtitle}>Hand-picked top providers</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View all →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.gridContainer}>
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} compact />
            ))}
          </View>
        </View>

        {/* Top Rated */}
        <View style={[styles.section, styles.topRatedSection]}>
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.sectionTitle}>Top Rated</Text>
              <Text style={styles.sectionSubtitle}>Highest rated by our community</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View all →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.gridContainer}>
            {topRatedServices.map((service) => (
              <ServiceCard key={service.id} service={service} compact />
            ))}
          </View>
        </View>

        {/* CTA Banner */}
        <View style={styles.ctaBanner}>
          <View style={styles.ctaCircle1} />
          <View style={styles.ctaCircle2} />
          <Text style={styles.ctaTitle}>Own a Business?</Text>
          <Text style={styles.ctaSubtitle}>
            List your service on Servio and reach thousands of local customers for free.
          </Text>
          <TouchableOpacity style={styles.ctaButton} activeOpacity={0.8}>
            <Text style={styles.ctaButtonText}>Add Your Listing →</Text>
          </TouchableOpacity>
        </View>

        {/* Footer spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    backgroundColor: '#7C3AED',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroLogo: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
    lineHeight: 36,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#DDD6FE',
    marginBottom: 20,
    lineHeight: 20,
  },
  searchBar: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchIconText: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1F2937',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    marginBottom: 12,
  },
  viewAllText: {
    fontSize: 14,
    color: '#7C3AED',
    fontWeight: '600',
    marginTop: 2,
  },
  categoriesScroll: {
    marginHorizontal: -4,
  },
  categoryChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    marginHorizontal: 4,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  categoryEmoji: {
    fontSize: 16,
    marginRight: 6,
  },
  categoryText: {
    fontSize: 13,
    color: '#1F2937',
    fontWeight: '500',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  serviceImagePlaceholder: {
    width: '100%',
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceEmoji: {
    fontSize: 32,
  },
  serviceInfo: {
    padding: 10,
  },
  serviceName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  serviceCategory: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 4,
  },
  serviceRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  starIcon: {
    fontSize: 10,
    marginRight: 3,
  },
  serviceRatingText: {
    fontSize: 11,
    color: '#6B7280',
  },
  servicePrice: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10B981',
  },
  topRatedSection: {
    backgroundColor: '#F5F3FF',
    marginHorizontal: 0,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  ctaBanner: {
    marginHorizontal: 16,
    marginTop: 20,
    padding: 24,
    backgroundColor: '#7C3AED',
    borderRadius: 24,
    alignItems: 'center',
    overflow: 'hidden',
  },
  ctaCircle1: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  ctaCircle2: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  ctaTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  ctaSubtitle: {
    fontSize: 14,
    color: '#DDD6FE',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 20,
  },
  ctaButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ctaButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#7C3AED',
  },
});