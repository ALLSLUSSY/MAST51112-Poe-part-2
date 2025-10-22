// App.tsx
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  ScrollView,
  Image,
  SafeAreaView,
  Modal,
  FlatList
} from 'react-native';

type RootStackParamList = {
  HomeTabs: undefined;
  HomeMain: undefined;
  Menu: undefined;
  RecipeDetail: { meal: Meal };
  Login: undefined;
  PurchaseHistory: undefined;
  Chefs: undefined;
  AddMeal: { onAddMeal: (meal: Meal) => void };
  ChefLogin: undefined;
  ChefPortal: undefined;
};

type Meal = {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
  cookTime: string;
  timerSeconds: number;
  category: 'breakfast' | 'lunch' | 'dinner';
};

type MealCategory = {
  breakfast: Meal[];
  lunch: Meal[];
  dinner: Meal[];
};

type Purchase = {
  id: string;
  mealName: string;
  price: string;
  amount: number;
  timestamp: string;
  image: string;
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

// Comprehensive meal image library with over a dozen images
const mealImageLibrary = {
  breakfast: [
    'https://images.unsplash.com/photo-1551785237-19a6dcce7e8e?w=400&h=300&fit=crop', // Avocado Toast
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop', // Pancakes
    'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop', // Breakfast Bowl
    'https://images.unsplash.com/photo-1525352412547-294f046d9724?w=400&h=300&fit=crop', // French Toast
    'https://images.unsplash.com/photo-1553530666-ba11a1d14c27?w=400&h=300&fit=crop', // Breakfast Burrito
    'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=300&fit=crop', // Eggs Benedict
  ],
  lunch: [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop', // Quinoa Bowl
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', // Burger
    'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', // Salad
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', // Pizza
    'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop', // Pasta
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop', // Sandwich
  ],
  dinner: [
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop', // Salmon
    'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop', // Steak
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop', // Pasta Dinner
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop', // Chicken Dinner
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop', // Gourmet Meal
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop', // Seafood Platter
  ]
};

// Initial meal data with over a dozen meals
const initialMealData: MealCategory = {
  breakfast: [
    {
      id: 1,
      name: 'Avocado Toast',
      price: '$12.99',
      image: mealImageLibrary.breakfast[0],
      description: 'Sourdough toast with smashed avocado, cherry tomatoes, and poached eggs',
      cookTime: '15 mins',
      timerSeconds: 900,
      category: 'breakfast'
    },
    {
      id: 2,
      name: 'Blueberry Pancakes',
      price: '$14.99',
      image: mealImageLibrary.breakfast[1],
      description: 'Fluffy pancakes with fresh blueberries and maple syrup',
      cookTime: '20 mins',
      timerSeconds: 1200,
      category: 'breakfast'
    },
    {
      id: 3,
      name: 'Acai Breakfast Bowl',
      price: '$16.99',
      image: mealImageLibrary.breakfast[2],
      description: 'Organic acai bowl with granola, fresh fruits, and honey',
      cookTime: '10 mins',
      timerSeconds: 600,
      category: 'breakfast'
    },
    {
      id: 4,
      name: 'French Toast Deluxe',
      price: '$15.99',
      image: mealImageLibrary.breakfast[3],
      description: 'Brioche french toast with berries and whipped cream',
      cookTime: '18 mins',
      timerSeconds: 1080,
      category: 'breakfast'
    },
    {
      id: 5,
      name: 'Breakfast Burrito',
      price: '$13.99',
      image: mealImageLibrary.breakfast[4],
      description: 'Scrambled eggs, black beans, avocado, and salsa in tortilla',
      cookTime: '12 mins',
      timerSeconds: 720,
      category: 'breakfast'
    },
  ],
  lunch: [
    {
      id: 6,
      name: 'Quinoa Power Bowl',
      price: '$18.99',
      image: mealImageLibrary.lunch[0],
      description: 'Organic quinoa with roasted vegetables and tahini dressing',
      cookTime: '30 mins',
      timerSeconds: 1800,
      category: 'lunch'
    },
    {
      id: 7,
      name: 'Gourmet Burger',
      price: '$22.99',
      image: mealImageLibrary.lunch[1],
      description: 'Angus beef burger with caramelized onions and truffle aioli',
      cookTime: '35 mins',
      timerSeconds: 2100,
      category: 'lunch'
    },
    {
      id: 8,
      name: 'Mediterranean Salad',
      price: '$16.99',
      image: mealImageLibrary.lunch[2],
      description: 'Fresh greens with feta, olives, cucumbers, and lemon vinaigrette',
      cookTime: '15 mins',
      timerSeconds: 900,
      category: 'lunch'
    },
    {
      id: 9,
      name: 'Margherita Pizza',
      price: '$19.99',
      image: mealImageLibrary.lunch[3],
      description: 'Wood-fired pizza with fresh mozzarella and basil',
      cookTime: '25 mins',
      timerSeconds: 1500,
      category: 'lunch'
    },
    {
      id: 10,
      name: 'Truffle Pasta',
      price: '$24.99',
      image: mealImageLibrary.lunch[4],
      description: 'Fresh pasta with black truffle and parmesan cream sauce',
      cookTime: '20 mins',
      timerSeconds: 1200,
      category: 'lunch'
    },
  ],
  dinner: [
    {
      id: 11,
      name: 'Pan-Seared Salmon',
      price: '$28.99',
      image: mealImageLibrary.dinner[0],
      description: 'Atlantic salmon with lemon butter sauce and seasonal vegetables',
      cookTime: '25 mins',
      timerSeconds: 1500,
      category: 'dinner'
    },
    {
      id: 12,
      name: 'Filet Mignon',
      price: '$34.99',
      image: mealImageLibrary.dinner[1],
      description: '8oz grass-fed beef tenderloin with red wine reduction',
      cookTime: '40 mins',
      timerSeconds: 2400,
      category: 'dinner'
    },
    {
      id: 13,
      name: 'Lobster Pasta',
      price: '$32.99',
      image: mealImageLibrary.dinner[2],
      description: 'Fresh linguine with Maine lobster and garlic white wine sauce',
      cookTime: '30 mins',
      timerSeconds: 1800,
      category: 'dinner'
    },
    {
      id: 14,
      name: 'Herb Roasted Chicken',
      price: '$26.99',
      image: mealImageLibrary.dinner[3],
      description: 'Free-range chicken with rosemary, thyme, and roasted potatoes',
      cookTime: '45 mins',
      timerSeconds: 2700,
      category: 'dinner'
    },
    {
      id: 15,
      name: 'Seafood Platter',
      price: '$38.99',
      image: mealImageLibrary.dinner[4],
      description: 'Grilled shrimp, scallops, and calamari with lemon herb butter',
      cookTime: '35 mins',
      timerSeconds: 2100,
      category: 'dinner'
    },
  ]
};

// Sample purchase history
const samplePurchases: Purchase[] = [
  {
    id: '1',
    mealName: 'Pan-Seared Salmon',
    price: '$28.99',
    amount: 28.99,
    timestamp: '2024-01-15 14:30:25',
    image: mealImageLibrary.dinner[0]
  },
  {
    id: '2',
    mealName: 'Gourmet Burger',
    price: '$22.99',
    amount: 22.99,
    timestamp: '2024-01-14 12:15:42',
    image: mealImageLibrary.lunch[1]
  },
  {
    id: '3',
    mealName: 'Truffle Pasta',
    price: '$24.99',
    amount: 24.99,
    timestamp: '2024-01-13 19:20:15',
    image: mealImageLibrary.lunch[4]
  }
];

// Timer Component
const TimerModal = ({ 
  visible, 
  onClose, 
  timerSeconds, 
  mealName 
}: { 
  visible: boolean; 
  onClose: () => void; 
  timerSeconds: number; 
  mealName: string; 
}) => {
  const [timeLeft, setTimeLeft] = useState(timerSeconds);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prevTime => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      Alert.alert('⏰ Timer Complete!', `Your ${mealName} is ready!`);
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mealName]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setTimeLeft(timerSeconds);
    setIsRunning(false);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.timerModalOverlay}>
        <View style={styles.timerModal}>
          <Text style={styles.timerTitle}>Cooking Timer</Text>
          <Text style={styles.timerMealName}>{mealName}</Text>
          
          <View style={styles.timerDisplay}>
            <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
          </View>
          
          <View style={styles.timerButtons}>
            <TouchableOpacity 
              style={[styles.timerButton, styles.startButton]}
              onPress={() => setIsRunning(!isRunning)}
            >
              <Text style={styles.timerButtonText}>
                {isRunning ? '⏸️ Pause' : '⏵ Start'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.timerButton, styles.resetButton]}
              onPress={resetTimer}
            >
              <Text style={styles.timerButtonText}>🔄 Reset</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.timerButton, styles.closeButton]}
              onPress={onClose}
            >
              <Text style={styles.timerButtonText}>❌ Close</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.timerHint}>
            {isRunning ? 'Cooking in progress...' : 'Ready to start cooking!'}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

// Meal Card Component
const MealCard = ({ 
  meal, 
  onPress 
}: { 
  meal: Meal; 
  onPress: () => void; 
}) => (
  <TouchableOpacity style={styles.mealCard} onPress={onPress}>
    <Image source={{ uri: meal.image }} style={styles.mealImage} />
    <View style={styles.mealInfo}>
      <Text style={styles.mealName}>{meal.name}</Text>
      <Text style={styles.mealDescription}>{meal.description}</Text>
      <View style={styles.mealDetails}>
        <Text style={styles.mealPrice}>{meal.price}</Text>
        <Text style={styles.cookTime}>{meal.cookTime}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

// Chef Portal Screen - Entry point for chefs
const ChefPortalScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.chefPortalContainer}>
        <Text style={styles.title}>ChefMate</Text>
        <Text style={styles.subtitle}>Professional Chef Portal</Text>
        
        <View style={styles.chefPortalCard}>
          <View style={styles.chefBadge}>
            <Text style={styles.chefBadgeText}>👨‍🍳 EXCLUSIVE CHEF ACCESS</Text>
          </View>
          
          <Text style={styles.chefPortalTitle}>Welcome to Chef's Kitchen</Text>
          <Text style={styles.chefPortalSubtitle}>
            Access professional tools to manage your culinary creations and reach food enthusiasts
          </Text>
          
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop' }} 
            style={styles.chefPortalImage} 
          />
          
          <View style={styles.chefFeatures}>
            <Text style={styles.featuresTitle}>Chef Features:</Text>
            <Text style={styles.featureItem}>• Add and manage your meals</Text>
            <Text style={styles.featureItem}>• Professional image gallery</Text>
            <Text style={styles.featureItem}>• Real-time menu updates</Text>
            <Text style={styles.featureItem}>• Track your creations</Text>
            <Text style={styles.featureItem}>• Reach food enthusiasts</Text>
          </View>

          <TouchableOpacity 
            style={styles.chefLoginPortalButton}
            onPress={() => navigation.navigate('ChefLogin')}
          >
            <Text style={styles.chefLoginPortalButtonText}>🔐 Chef Login</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.chefRegisterButton}
            onPress={() => Alert.alert('Chef Registration', 'Contact admin@chefmate.com to register as a chef')}
          >
            <Text style={styles.chefRegisterButtonText}>📝 Apply as Chef</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.navigate('HomeMain')}
          >
            <Text style={styles.backButtonText}>← Back to Main App</Text>
          </TouchableOpacity>

          <View style={styles.chefInfo}>
            <Text style={styles.chefInfoTitle}>For Professional Chefs Only</Text>
            <Text style={styles.chefInfoText}>
              This portal is exclusively for certified chefs and culinary professionals. 
              If you're a home cook, please use our regular app features.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Chef Login Screen - Separate from user login
const ChefLoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChefLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }
    
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      
      const chefCredentials = [
        { email: 'chef@chefmate.com', password: 'chef123', name: 'Master Chef' },
        { email: 'cook@chefmate.com', password: 'cook123', name: 'Professional Cook' },
        { email: 'demo@chefmate.com', password: 'demo123', name: 'Demo Chef' }
      ];
      
      const validChef = chefCredentials.find(
        cred => cred.email === email && cred.password === password
      );
      
      if (validChef) {
        Alert.alert('Welcome Back, Chef!', `Successfully logged in as ${validChef.name}`, [
          {
            text: 'Enter Kitchen',
            onPress: () => {
              navigation.navigate('Chefs');
            }
          }
        ]);
      } else {
        Alert.alert('Access Denied', 'Invalid chef credentials. Please use chef account.');
      }
    }, 1500);
  };

  const fillDemoChefCredentials = () => {
    setEmail('chef@chefmate.com');
    setPassword('chef123');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.loginScrollContainer}>
        <Text style={styles.title}>ChefMate</Text>
        <Text style={styles.subtitle}>Professional Chef Login</Text>
        
        <View style={styles.chefLoginForm}>
          <View style={styles.chefBadge}>
            <Text style={styles.chefBadgeText}>👨‍🍳 CHEF ACCESS ONLY</Text>
          </View>
          
          <Text style={styles.loginTitle}>Chef's Kitchen</Text>
          <Text style={styles.loginSubtitle}>Sign in to access professional chef tools</Text>
          
          <TextInput 
            placeholder="Chef Email" 
            style={styles.input}
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            editable={!isLoading}
          />
          <TextInput 
            placeholder="Chef Password" 
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
            editable={!isLoading}
          />
          
          <TouchableOpacity 
            style={[
              styles.chefLoginButton, 
              isLoading && styles.loginButtonDisabled
            ]} 
            onPress={handleChefLogin}
            disabled={isLoading}
          >
            <Text style={styles.chefLoginButtonText}>
              {isLoading ? 'Authenticating...' : '👨‍🍳 Chef Login'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.demoButton} 
            onPress={fillDemoChefCredentials}
            disabled={isLoading}
          >
            <Text style={styles.demoButtonText}>Fill Demo Chef Credentials</Text>
          </TouchableOpacity>

          <View style={styles.demoAccounts}>
            <Text style={styles.demoAccountsTitle}>Demo Chef Accounts:</Text>
            <Text style={styles.demoAccount}>• chef@chefmate.com / chef123</Text>
            <Text style={styles.demoAccount}>• cook@chefmate.com / cook123</Text>
            <Text style={styles.demoAccount}>• demo@chefmate.com / demo123</Text>
          </View>
          
          <TouchableOpacity 
            onPress={() => navigation.navigate('ChefPortal')}
            disabled={isLoading}
          >
            <Text style={styles.link}>← Back to Chef Portal</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => navigation.navigate('HomeMain')}
            disabled={isLoading}
          >
            <Text style={styles.link}>← Back to Main App</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Chefs Screen - Where chefs can add and manage meals
const ChefsScreen = ({ navigation }: any) => {
  const [mealData, setMealData] = useState<MealCategory>(initialMealData);
  const [chefMeals, setChefMeals] = useState<Meal[]>([]);

  // Combine all meals for display
  useEffect(() => {
    const allMeals = [
      ...mealData.breakfast,
      ...mealData.lunch,
      ...mealData.dinner
    ];
    setChefMeals(allMeals);
  }, [mealData]);

  const deleteMeal = (mealId: number) => {
    Alert.alert(
      'Delete Meal',
      'Are you sure you want to delete this meal?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedBreakfast = mealData.breakfast.filter(meal => meal.id !== mealId);
            const updatedLunch = mealData.lunch.filter(meal => meal.id !== mealId);
            const updatedDinner = mealData.dinner.filter(meal => meal.id !== mealId);
            
            setMealData({
              breakfast: updatedBreakfast,
              lunch: updatedLunch,
              dinner: updatedDinner
            });
            
            Alert.alert('Success', 'Meal deleted successfully!');
          },
        },
      ]
    );
  };

  const addNewMeal = (newMeal: Meal) => {
    const category = newMeal.category;
    setMealData(prev => ({
      ...prev,
      [category]: [...prev[category], newMeal]
    }));
  };

  const handleChefLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout from chef mode?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            navigation.navigate('ChefPortal');
          },
        },
      ]
    );
  };

  const renderChefMeal = ({ item }: { item: Meal }) => (
    <View style={styles.chefMealCard}>
      <Image source={{ uri: item.image }} style={styles.chefMealImage} />
      <View style={styles.chefMealInfo}>
        <Text style={styles.chefMealName}>{item.name}</Text>
        <Text style={styles.chefMealDescription}>{item.description}</Text>
        <View style={styles.chefMealDetails}>
          <Text style={styles.chefMealPrice}>{item.price}</Text>
          <Text style={styles.chefMealCategory}>{item.category}</Text>
          <Text style={styles.chefMealTime}>{item.cookTime}</Text>
        </View>
        <View style={styles.chefMealActions}>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => navigation.navigate('RecipeDetail', { meal: item })}
          >
            <Text style={styles.editButtonText}>👁️ View</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.deleteButton}
            onPress={() => deleteMeal(item.id)}
          >
            <Text style={styles.deleteButtonText}>🗑️ Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.chefHeader}>
          <View>
            <Text style={styles.title}>Chef's Kitchen</Text>
            <Text style={styles.subtitle}>Manage Your Culinary Creations</Text>
          </View>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleChefLogout}
          >
            <Text style={styles.logoutButtonText}>🚪 Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{chefMeals.length}</Text>
            <Text style={styles.statLabel}>Total Meals</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{mealData.breakfast.length}</Text>
            <Text style={styles.statLabel}>Breakfast</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{mealData.lunch.length}</Text>
            <Text style={styles.statLabel}>Lunch</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{mealData.dinner.length}</Text>
            <Text style={styles.statLabel}>Dinner</Text>
          </View>
        </View>

        {/* Add Meal Button */}
        <TouchableOpacity 
          style={styles.addMealButton}
          onPress={() => navigation.navigate('AddMeal', { onAddMeal: addNewMeal })}
        >
          <Text style={styles.addMealButtonText}>➕ Add New Meal</Text>
        </TouchableOpacity>

        {/* Chef's Meals List */}
        <View style={styles.chefMealsContainer}>
          <Text style={styles.sectionTitle}>Your Meals ({chefMeals.length} total)</Text>
          {chefMeals.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No meals created yet</Text>
              <Text style={styles.emptyStateSubtext}>Start by adding your first culinary masterpiece!</Text>
            </View>
          ) : (
            <FlatList
              data={chefMeals}
              renderItem={renderChefMeal}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Add Meal Screen
const AddMealScreen = ({ route, navigation }: any) => {
  const { onAddMeal } = route.params;
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [category, setCategory] = useState<'breakfast' | 'lunch' | 'dinner'>('breakfast');
  const [image, setImage] = useState('');

  const generateRandomImage = () => {
    const images = mealImageLibrary[category];
    const randomImage = images[Math.floor(Math.random() * images.length)];
    setImage(randomImage);
  };

  const calculateTimerSeconds = (timeString: string) => {
    const minutes = parseInt(timeString) || 0;
    return minutes * 60;
  };

  const handleAddMeal = () => {
    if (!name || !price || !description || !cookTime) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!image) {
      Alert.alert('Error', 'Please generate an image for your meal');
      return;
    }

    const newMeal: Meal = {
      id: Date.now(),
      name,
      price: `$${parseFloat(price).toFixed(2)}`,
      image,
      description,
      cookTime: `${cookTime} mins`,
      timerSeconds: calculateTimerSeconds(cookTime),
      category
    };

    onAddMeal(newMeal);
    Alert.alert('Success', 'Meal added successfully!', [
      {
        text: 'OK',
        onPress: () => navigation.goBack(),
      }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <Text style={styles.title}>Add New Meal</Text>
        <Text style={styles.subtitle}>Create Your Culinary Masterpiece</Text>

        <View style={styles.addMealForm}>
          <Text style={styles.formLabel}>Meal Name</Text>
          <TextInput
            style={styles.formInput}
            placeholder="Enter meal name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.formLabel}>Price</Text>
          <TextInput
            style={styles.formInput}
            placeholder="Enter price (e.g., 12.99)"
            value={price}
            onChangeText={setPrice}
            keyboardType="decimal-pad"
          />

          <Text style={styles.formLabel}>Description</Text>
          <TextInput
            style={[styles.formInput, styles.textArea]}
            placeholder="Enter meal description"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />

          <Text style={styles.formLabel}>Cooking Time (minutes)</Text>
          <TextInput
            style={styles.formInput}
            placeholder="Enter cooking time in minutes"
            value={cookTime}
            onChangeText={setCookTime}
            keyboardType="number-pad"
          />

          <Text style={styles.formLabel}>Category</Text>
          <View style={styles.categoryButtons}>
            <TouchableOpacity
              style={[styles.addCategoryButton, category === 'breakfast' && styles.activeCategory]}
              onPress={() => setCategory('breakfast')}
            >
              <Text style={[styles.addCategoryButtonText, category === 'breakfast' && styles.activeCategoryText]}>
                🍳 Breakfast
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.addCategoryButton, category === 'lunch' && styles.activeCategory]}
              onPress={() => setCategory('lunch')}
            >
              <Text style={[styles.addCategoryButtonText, category === 'lunch' && styles.activeCategoryText]}>
                🥗 Lunch
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.addCategoryButton, category === 'dinner' && styles.activeCategory]}
              onPress={() => setCategory('dinner')}
            >
              <Text style={[styles.addCategoryButtonText, category === 'dinner' && styles.activeCategoryText]}>
                🍝 Dinner
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.formLabel}>Meal Image</Text>
          <TouchableOpacity 
            style={styles.generateImageButton}
            onPress={generateRandomImage}
          >
            <Text style={styles.generateImageButtonText}>🎲 Generate Random Image</Text>
          </TouchableOpacity>

          {image ? (
            <View style={styles.imagePreview}>
              <Image source={{ uri: image }} style={styles.previewImage} />
              <Text style={styles.imagePreviewText}>Selected Image Preview</Text>
            </View>
          ) : (
            <Text style={styles.noImageText}>No image selected yet</Text>
          )}

          <TouchableOpacity 
            style={styles.submitButton}
            onPress={handleAddMeal}
          >
            <Text style={styles.submitButtonText}>🍳 Add Meal to Menu</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Purchase History Screen
const PurchaseHistoryScreen = ({ navigation }: any) => {
  const [purchases, setPurchases] = useState<Purchase[]>(samplePurchases);

  const totalSpent = purchases.reduce((sum, purchase) => sum + purchase.amount, 0);

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const clearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all purchase history?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => setPurchases([]),
        },
      ]
    );
  };

  const addSampleData = () => {
    setPurchases(samplePurchases);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <Text style={styles.title}>Purchase History</Text>
        <Text style={styles.subtitle}>Your Cooking Journey</Text>

        {/* Total Spending Card */}
        <View style={styles.totalCard}>
          <Text style={styles.totalTitle}>Total Amount Spent</Text>
          <Text style={styles.totalAmount}>${totalSpent.toFixed(2)}</Text>
          <Text style={styles.totalSubtitle}>Across {purchases.length} purchases</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          {purchases.length > 0 ? (
            <TouchableOpacity style={styles.clearButton} onPress={clearHistory}>
              <Text style={styles.clearButtonText}>🗑️ Clear History</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.addDataButton} onPress={addSampleData}>
              <Text style={styles.addDataButtonText}>📊 Add Sample Data</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Purchase List */}
        <View style={styles.purchasesContainer}>
          <Text style={styles.sectionTitle}>Recent Purchases</Text>
          {purchases.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No purchases yet</Text>
              <Text style={styles.emptyStateSubtext}>Start cooking by browsing our menu!</Text>
              <TouchableOpacity 
                style={styles.browseButton}
                onPress={() => navigation.navigate('Menu')}
              >
                <Text style={styles.browseButtonText}>Browse Menu</Text>
              </TouchableOpacity>
            </View>
          ) : (
            purchases.map((purchase) => (
              <View key={purchase.id} style={styles.purchaseCard}>
                <Image source={{ uri: purchase.image }} style={styles.purchaseImage} />
                <View style={styles.purchaseInfo}>
                  <Text style={styles.purchaseName}>{purchase.mealName}</Text>
                  <Text style={styles.purchasePrice}>{purchase.price}</Text>
                  <Text style={styles.purchaseDate}>{formatDate(purchase.timestamp)}</Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Menu Screen
const MenuScreen = ({ navigation }: any) => {
  const [activeCategory, setActiveCategory] = useState<keyof MealCategory>('breakfast');
  const [mealData, setMealData] = useState<MealCategory>(initialMealData);

  const renderMeals = () => {
    const meals = mealData[activeCategory];
    return meals.map(meal => (
      <MealCard 
        key={meal.id}
        meal={meal}
        onPress={() => navigation.navigate('RecipeDetail', { meal })}
      />
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <Text style={styles.title}>ChefMate Menu</Text>
        <Text style={styles.subtitle}>Cook Like the Masters</Text>
        
        {/* Category Selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
          <TouchableOpacity 
            style={[styles.categoryButton, activeCategory === 'breakfast' && styles.activeCategory]}
            onPress={() => setActiveCategory('breakfast')}
          >
            <Text style={[styles.categoryText, activeCategory === 'breakfast' && styles.activeCategoryText]}>
              🍳 Breakfast
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.categoryButton, activeCategory === 'lunch' && styles.activeCategory]}
            onPress={() => setActiveCategory('lunch')}
          >
            <Text style={[styles.categoryText, activeCategory === 'lunch' && styles.activeCategoryText]}>
              🥗 Lunch
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.categoryButton, activeCategory === 'dinner' && styles.activeCategory]}
            onPress={() => setActiveCategory('dinner')}
          >
            <Text style={[styles.categoryText, activeCategory === 'dinner' && styles.activeCategoryText]}>
              🍝 Dinner
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Meals Grid */}
        <View style={styles.mealsContainer}>
          {renderMeals()}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Recipe Detail Screen
const RecipeDetailScreen = ({ route, navigation }: any) => {
  const { meal } = route.params as { meal: Meal };
  const [timerVisible, setTimerVisible] = useState(false);

  const startCooking = () => {
    setTimerVisible(true);
  };

  const purchaseMeal = () => {
    Alert.alert(
      'Purchase Confirmation',
      `Would you like to purchase ${meal.name} for ${meal.price}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Purchase',
          onPress: () => {
            Alert.alert('Success!', `You've purchased ${meal.name}! Check your purchase history.`);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <Image source={{ uri: meal.image }} style={styles.detailImage} />
        
        <View style={styles.recipeHeader}>
          <Text style={styles.recipeTitle}>{meal.name}</Text>
          <Text style={styles.recipePrice}>{meal.price}</Text>
        </View>
        
        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Cooking Time</Text>
            <Text style={styles.infoValue}>{meal.cookTime}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Difficulty</Text>
            <Text style={styles.infoValue}>Medium</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Category</Text>
            <Text style={styles.infoValue}>{meal.category}</Text>
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{meal.description}</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <Text style={styles.ingredient}>• Fresh ingredients</Text>
          <Text style={styles.ingredient}>• Organic produce</Text>
          <Text style={styles.ingredient}>• Premium spices</Text>
          <Text style={styles.ingredient}>• Chef-selected items</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instruction}>1. Prepare all ingredients as directed</Text>
          <Text style={styles.instruction}>2. Follow chef's cooking techniques</Text>
          <Text style={styles.instruction}>3. Cook to perfection</Text>
          <Text style={styles.instruction}>4. Plate and serve immediately</Text>
        </View>

        <TouchableOpacity 
          style={styles.cookButton}
          onPress={startCooking}
        >
          <Text style={styles.cookButtonText}>⏰ Start Cooking Timer</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.purchaseButton}
          onPress={purchaseMeal}
        >
          <Text style={styles.purchaseButtonText}>💳 Purchase This Meal</Text>
        </TouchableOpacity>

        <TimerModal 
          visible={timerVisible}
          onClose={() => setTimerVisible(false)}
          timerSeconds={meal.timerSeconds}
          mealName={meal.name}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

// Home Screen
const HomeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <Text style={styles.title}>ChefMate</Text>
        <Text style={styles.subtitle}>Cook Like the Masters</Text>
        
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome to ChefMate!</Text>
          
          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigation.navigate('Menu')}
            >
              <Text style={styles.quickActionText}>🍽️ Browse Menu</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigation.navigate('PurchaseHistory')}
            >
              <Text style={styles.quickActionText}>💰 My Purchases</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.quickActionText}>👤 User Login</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.quickActionButton, styles.chefAccessButton]}
              onPress={() => navigation.navigate('ChefPortal')}
            >
              <Text style={[styles.quickActionText, styles.chefAccessText]}>👨‍🍳 Chef Portal</Text>
            </TouchableOpacity>
          </View>

          {/* Featured Meals */}
          <Text style={styles.sectionTitle}>Today's Specials</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredScroll}>
            <TouchableOpacity 
              style={styles.featuredCard}
              onPress={() => navigation.navigate('RecipeDetail', { meal: initialMealData.breakfast[0] })}
            >
              <Image source={{ uri: initialMealData.breakfast[0].image }} style={styles.featuredImage} />
              <Text style={styles.featuredName}>{initialMealData.breakfast[0].name}</Text>
              <Text style={styles.featuredPrice}>{initialMealData.breakfast[0].price}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.featuredCard}
              onPress={() => navigation.navigate('RecipeDetail', { meal: initialMealData.lunch[0] })}
            >
              <Image source={{ uri: initialMealData.lunch[0].image }} style={styles.featuredImage} />
              <Text style={styles.featuredName}>{initialMealData.lunch[0].name}</Text>
              <Text style={styles.featuredPrice}>{initialMealData.lunch[0].price}</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.featuredCard}
              onPress={() => navigation.navigate('RecipeDetail', { meal: initialMealData.dinner[0] })}
            >
              <Image source={{ uri: initialMealData.dinner[0].image }} style={styles.featuredImage} />
              <Text style={styles.featuredName}>{initialMealData.dinner[0].name}</Text>
              <Text style={styles.featuredPrice}>{initialMealData.dinner[0].price}</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Chef Access Section */}
          <View style={styles.chefAccessSection}>
            <Text style={styles.chefAccessTitle}>Are you a Professional Chef?</Text>
            <Text style={styles.chefAccessSubtitle}>
              Join our exclusive chef community to showcase your culinary creations
            </Text>
            <TouchableOpacity 
              style={styles.chefPortalMainButton}
              onPress={() => navigation.navigate('ChefPortal')}
            >
              <Text style={styles.chefPortalMainButtonText}>🚀 Enter Chef Portal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// LOGIN SCREEN - Regular user login only
const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }
    
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Login successful!', [
        {
          text: 'OK',
          onPress: () => {
            navigation.navigate('HomeMain');
          }
        }
      ]);
    }, 1500);
  };

  const fillDemoCredentials = () => {
    setEmail('user@chefmate.com');
    setPassword('password');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.loginScrollContainer}>
        <Text style={styles.title}>ChefMate</Text>
        <Text style={styles.subtitle}>Cook Like the Masters</Text>
        
        <View style={styles.loginForm}>
          <Text style={styles.loginTitle}>Welcome Back!</Text>
          <Text style={styles.loginSubtitle}>Sign in to continue your culinary journey</Text>
          
          <TextInput 
            placeholder="Email" 
            style={styles.input}
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            editable={!isLoading}
          />
          <TextInput 
            placeholder="Password" 
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
            editable={!isLoading}
          />
          
          <TouchableOpacity 
            style={[
              styles.loginButton, 
              isLoading && styles.loginButtonDisabled
            ]} 
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Logging in...' : 'Login'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.demoButton} 
            onPress={fillDemoCredentials}
            disabled={isLoading}
          >
            <Text style={styles.demoButtonText}>Fill Demo Credentials</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            disabled={isLoading}
          >
            <Text style={styles.link}>Back to Home</Text>
          </TouchableOpacity>

          <View style={styles.chefRedirect}>
            <Text style={styles.chefRedirectText}>Professional Chef?</Text>
            <TouchableOpacity 
              onPress={() => navigation.navigate('ChefPortal')}
              disabled={isLoading}
            >
              <Text style={styles.chefRedirectLink}>Access Chef Portal →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Tab Navigator Component
const HomeTabs = () => {
  return (
    <Tab.Navigator 
      screenOptions={{ 
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ 
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size - 2 }}>🏠</Text>
          )
        }} 
      />
      <Tab.Screen 
        name="Menu" 
        component={MenuScreen}
        options={{ 
          tabBarLabel: 'Menu',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size - 2 }}>🍽️</Text>
          )
        }} 
      />
      <Tab.Screen 
        name="Purchases" 
        component={PurchaseHistoryScreen}
        options={{ 
          tabBarLabel: 'Purchases',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size - 2 }}>💰</Text>
          )
        }} 
      />
      <Tab.Screen 
        name="Profile" 
        component={LoginScreen}
        options={{ 
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size - 2 }}>👤</Text>
          )
        }} 
      />
    </Tab.Navigator>
  );
};

// Main Stack Navigator
const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeTabs" component={HomeTabs} options={{ headerShown: false }} />
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ title: 'ChefMate' }} />
      <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Our Menu' }} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} options={{ title: 'Recipe' }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
      <Stack.Screen name="PurchaseHistory" component={PurchaseHistoryScreen} options={{ title: 'Purchase History' }} />
      <Stack.Screen name="ChefPortal" component={ChefPortalScreen} options={{ title: 'Chef Portal', headerShown: false }} />
      <Stack.Screen name="ChefLogin" component={ChefLoginScreen} options={{ title: 'Chef Login', headerShown: false }} />
      <Stack.Screen name="Chefs" component={ChefsScreen} options={{ title: 'Chef\'s Kitchen', headerShown: false }} />
      <Stack.Screen name="AddMeal" component={AddMealScreen} options={{ title: 'Add New Meal' }} />
    </Stack.Navigator>
  );
};

// Main App
export default function App() {
  return (
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
  );
}

// ... (styles remain exactly the same as in your original code)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  loginScrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  chefPortalContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  featuredScroll: {
    marginHorizontal: -5,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    color: '#2E7D32',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  welcomeSection: {
    padding: 20,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  // ... (all other styles remain exactly the same)
  // Chef Portal Styles
  chefPortalCard: {
    backgroundColor: '#FFF8E1',
    padding: 25,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFA000',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  chefPortalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#FF6F00',
  },
  chefPortalSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
    color: '#666',
    lineHeight: 22,
  },
  chefPortalImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 25,
  },
  chefFeatures: {
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#FF6F00',
  },
  featureItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  chefLoginPortalButton: {
    backgroundColor: '#FF6F00',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  chefLoginPortalButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  chefRegisterButton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#45a049',
  },
  chefRegisterButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#f5f5f5',
  },
  backButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  chefInfo: {
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  chefInfoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#FF6F00',
  },
  chefInfoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  // Chef Access Section in Home
  chefAccessSection: {
    backgroundColor: '#FFF8E1',
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
    borderWidth: 2,
    borderColor: '#FFA000',
  },
  chefAccessTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#FF6F00',
  },
  chefAccessSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  chefPortalMainButton: {
    backgroundColor: '#FF6F00',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  chefPortalMainButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chefAccessButton: {
    backgroundColor: '#FFF8E1',
    borderColor: '#FFA000',
  },
  chefAccessText: {
    color: '#FF6F00',
  },
  chefRedirect: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    alignItems: 'center',
  },
  chefRedirectText: {
    fontSize: 14,
    color: '#1976D2',
    marginBottom: 5,
  },
  chefRedirectLink: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: 'bold',
  },
  // Category Styles
  categoryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#f5f5f5',
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeCategory: {
    backgroundColor: '#4CAF50',
    borderColor: '#2E7D32',
  },
  categoryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeCategoryText: {
    color: '#fff',
  },
  // Meal Card Styles
  mealsContainer: {
    paddingHorizontal: 20,
  },
  mealCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mealImage: {
    width: '100%',
    height: 200,
  },
  mealInfo: {
    padding: 15,
  },
  mealName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  mealDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 18,
  },
  mealDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  cookTime: {
    fontSize: 14,
    color: '#999',
  },
  // Recipe Detail Styles
  detailImage: {
    width: '100%',
    height: 300,
  },
  recipeHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  recipeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  recipePrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  infoSection: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
  },
  ingredient: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
  },
  instruction: {
    fontSize: 16,
    marginBottom: 12,
    color: '#555',
    lineHeight: 22,
  },
  cookButton: {
    backgroundColor: '#4CAF50',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    margin: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  cookButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  purchaseButton: {
    backgroundColor: '#2196F3',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  purchaseButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  // Timer Modal Styles
  timerModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerModal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  timerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  timerMealName: {
    fontSize: 18,
    color: '#4CAF50',
    marginBottom: 20,
    textAlign: 'center',
  },
  timerDisplay: {
    backgroundColor: '#f8f8f8',
    padding: 30,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#4CAF50',
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  timerButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 15,
  },
  timerButton: {
    padding: 15,
    borderRadius: 10,
    margin: 5,
    minWidth: 100,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#4CAF50',
  },
  resetButton: {
    backgroundColor: '#FF9800',
  },
  closeButton: {
    backgroundColor: '#F44336',
  },
  timerButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  timerHint: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  // Home Screen Styles
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
    flexWrap: 'wrap',
  },
  quickActionButton: {
    backgroundColor: '#E8F5E8',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#4CAF50',
    minWidth: 100,
  },
  quickActionText: {
    color: '#2E7D32',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  featuredCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 5,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuredImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
  },
  featuredName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  featuredPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  // Purchase History Styles
  totalCard: {
    backgroundColor: '#E8F5E8',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  totalTitle: {
    fontSize: 18,
    color: '#2E7D32',
    marginBottom: 10,
  },
  totalAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
  },
  totalSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  actionButtons: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  clearButton: {
    backgroundColor: '#FF6B6B',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addDataButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addDataButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  purchasesContainer: {
    paddingHorizontal: 20,
  },
  purchaseCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  purchaseImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  purchaseInfo: {
    flex: 1,
  },
  purchaseName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  purchasePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
  },
  purchaseDate: {
    fontSize: 12,
    color: '#666',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 10,
  },
  emptyStateSubtext: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 20,
  },
  browseButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  browseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Login Styles
  loginForm: {
    padding: 20,
    backgroundColor: '#f8f8f8',
    margin: 20,
    borderRadius: 15,
  },
  chefLoginForm: {
    padding: 20,
    backgroundColor: '#FFF8E1',
    margin: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#FFA000',
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#2E7D32',
  },
  loginSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  loginButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  chefLoginButton: {
    backgroundColor: '#FFA000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  loginButtonDisabled: {
    backgroundColor: '#cccccc',
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chefLoginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  demoButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  demoButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  link: {
    color: '#4CAF50',
    textAlign: 'center',
    marginTop: 10,
  },
  // Chef Badge
  chefBadge: {
    backgroundColor: '#FFA000',
    padding: 10,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  chefBadgeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Demo Accounts
  demoAccounts: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  demoAccountsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1976D2',
  },
  demoAccount: {
    fontSize: 12,
    color: '#555',
    marginBottom: 4,
  },
  // Chef Header
  chefHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  logoutButton: {
    backgroundColor: '#F44336',
    padding: 10,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Tab Bar
  tabBar: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingBottom: 5,
    paddingTop: 5,
    height: 60,
  },
  // Chefs Screen Styles
  statsCard: {
    backgroundColor: '#E8F5E8',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  addMealButton: {
    backgroundColor: '#4CAF50',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  addMealButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  chefMealsContainer: {
    paddingHorizontal: 20,
  },
  chefMealCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chefMealImage: {
    width: '100%',
    height: 150,
  },
  chefMealInfo: {
    padding: 15,
  },
  chefMealName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  chefMealDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 18,
  },
  chefMealDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  chefMealPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  chefMealCategory: {
    fontSize: 12,
    color: '#666',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  chefMealTime: {
    fontSize: 12,
    color: '#999',
  },
  chefMealActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  editButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#F44336',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Add Meal Screen Styles
  addMealForm: {
    padding: 20,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  formInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  categoryButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  addCategoryButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  addCategoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  generateImageButton: {
    backgroundColor: '#FF9800',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  generateImageButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  imagePreview: {
    alignItems: 'center',
    marginBottom: 20,
  },
  previewImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
  },
  imagePreviewText: {
    fontSize: 14,
    color: '#666',
  },
  noImageText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#9E9E9E',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});