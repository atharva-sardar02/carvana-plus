# Carvana Plus - Complete System Architecture & Flow Diagrams

## 1. Overall System Architecture

```mermaid
graph TB
    subgraph "Client Layer - React 18 + TypeScript + Vite"
        UI[User Interface]
        Pages[Pages Layer]
        Components[Components Layer]
        Contexts[Context Providers]
        Hooks[Custom Hooks]
        Libs[Library Services]
    end

    subgraph "State Management"
        AuthContext[Auth Context]
        CartContext[Cart Context]
        FavoritesContext[Favorites Context]
        ChatContext[Chat Context]
        UserPreferences[User Preferences]
    end

    subgraph "External Services"
        Firebase[Firebase Services]
        OpenAI[OpenAI API]
    end

    subgraph "Firebase Backend"
        Auth[Firebase Auth]
        Firestore[Cloud Firestore]
        Storage[Firebase Storage]
        Hosting[Firebase Hosting]
    end

    UI --> Pages
    Pages --> Components
    Components --> Contexts
    Components --> Hooks
    Hooks --> Libs
    Libs --> Firebase
    Libs --> OpenAI
    
    Contexts --> AuthContext
    Contexts --> CartContext
    Contexts --> FavoritesContext
    Contexts --> ChatContext
    
    Firebase --> Auth
    Firebase --> Firestore
    Firebase --> Storage
    Firebase --> Hosting
    
    AuthContext -.-> Auth
    CartContext -.-> Firestore
    FavoritesContext -.-> Firestore
    ChatContext -.-> Firestore
    ChatContext -.-> OpenAI
    UserPreferences -.-> Firestore

    style UI fill:#4F46E5
    style Firebase fill:#FFA000
    style OpenAI fill:#10A37F
```

## 2. User Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant SignInPage
    participant AuthContext
    participant FirebaseAuth
    participant Firestore
    participant ProtectedRoutes

    User->>SignInPage: Enter credentials
    SignInPage->>AuthContext: signIn(email, password)
    AuthContext->>FirebaseAuth: signInWithEmailAndPassword()
    FirebaseAuth-->>AuthContext: User object + JWT token
    AuthContext->>Firestore: getUserDocument(uid)
    Firestore-->>AuthContext: User profile (role, preferences)
    AuthContext-->>SignInPage: Authentication success
    SignInPage->>ProtectedRoutes: Navigate to dashboard
    ProtectedRoutes->>AuthContext: Check isAuthenticated
    AuthContext-->>ProtectedRoutes: User authorized
    ProtectedRoutes-->>User: Display protected content
```

## 3. Vehicle Discovery & Purchase Flow

```mermaid
graph TD
    Start([User visits site]) --> HomePage[Home Page]
    HomePage --> ViewFeatured[View Featured Vehicles]
    HomePage --> BrowseInventory[Browse Inventory]
    
    BrowseInventory --> InventoryPage[Inventory Page]
    InventoryPage --> ApplyFilters{Apply Filters?}
    ApplyFilters -->|Yes| FilterVehicles[Filter by make/price/year/body style]
    ApplyFilters -->|No| ViewAll[View All Vehicles]
    FilterVehicles --> SortVehicles[Sort Vehicles]
    ViewAll --> SortVehicles
    
    SortVehicles --> SortOptions{Sort Option}
    SortOptions -->|Price| SortByPrice[Sort by Price]
    SortOptions -->|Year| SortByYear[Sort by Year]
    SortOptions -->|Mileage| SortByMileage[Sort by Mileage]
    SortOptions -->|Relevance| PersonalizedSort[AI-Powered Relevance]
    
    PersonalizedSort --> LoadPreferences[Load User Preferences]
    LoadPreferences --> CalculateScores[Calculate Relevance Scores]
    CalculateScores --> TryOpenAI{OpenAI Available?}
    TryOpenAI -->|Yes| AIScoring[AI-Based Scoring]
    TryOpenAI -->|No| AlgoScoring[Weighted Algorithm]
    AIScoring --> DisplayResults[Display Sorted Results]
    AlgoScoring --> DisplayResults
    SortByPrice --> DisplayResults
    SortByYear --> DisplayResults
    SortByMileage --> DisplayResults
    
    DisplayResults --> SelectVehicle[User Selects Vehicle]
    SelectVehicle --> TrackView[Track Vehicle View]
    TrackView --> DetailPage[Vehicle Detail Page]
    
    DetailPage --> ViewGallery[View Image Gallery]
    DetailPage --> ReviewSpecs[Review Specifications]
    DetailPage --> ContactDealer[Contact Dealer]
    DetailPage --> AddToFavorites[Add to Favorites]
    DetailPage --> AddToCart[Add to Cart]
    
    AddToCart --> CartPage[Cart Page]
    CartPage --> ReviewCart{Review Cart}
    ReviewCart -->|Continue Shopping| InventoryPage
    ReviewCart -->|Proceed| CheckoutPage[Checkout Page]
    
    CheckoutPage --> Step1[Step 1: Contact Info]
    Step1 --> ValidateStep1{Valid?}
    ValidateStep1 -->|No| Step1
    ValidateStep1 -->|Yes| Step2[Step 2: Delivery Address]
    Step2 --> ValidateStep2{Valid?}
    ValidateStep2 -->|No| Step2
    ValidateStep2 -->|Yes| Step3[Step 3: Payment Mock]
    Step3 --> CreateOrder[Create Order in Firestore]
    CreateOrder --> ClearCart[Clear Shopping Cart]
    ClearCart --> Confirmation[Order Confirmation]
    Confirmation --> End([Purchase Complete])

    style Start fill:#10B981
    style End fill:#10B981
    style PersonalizedSort fill:#F59E0B
    style AIScoring fill:#8B5CF6
    style DetailPage fill:#3B82F6
```

## 4. AI Chatbot Interaction Flow

```mermaid
sequenceDiagram
    participant User
    participant ChatWidget
    participant ChatContext
    participant Firestore
    participant Chatbot
    participant OpenAI
    participant VehicleCards

    User->>ChatWidget: Click floating chat button
    ChatWidget->>ChatContext: Open chat (isOpen = true)
    ChatContext->>Firestore: Load all vehicles
    Firestore-->>ChatContext: Return vehicle inventory
    ChatContext->>ChatWidget: Display welcome message
    ChatWidget-->>User: Show quick action buttons

    User->>ChatWidget: Type question / Click quick action
    ChatWidget->>ChatContext: sendMessage(userMessage)
    ChatContext->>ChatContext: Add user message to history
    ChatContext->>Chatbot: sendChatMessage(message, history, vehicles)
    
    Chatbot->>Chatbot: Format vehicles for context
    Chatbot->>Chatbot: Build conversation history
    Chatbot->>OpenAI: POST /chat/completions
    Note over Chatbot,OpenAI: Sends: system prompt + inventory + conversation + user query
    
    OpenAI-->>Chatbot: AI response with recommendations
    Chatbot->>Chatbot: Extract vehicle references from response
    Chatbot-->>ChatContext: Return {content, vehicles[]}
    
    ChatContext->>ChatContext: Add assistant message to history
    ChatContext->>ChatWidget: Update messages state
    ChatWidget->>VehicleCards: Render embedded vehicle cards
    VehicleCards-->>User: Display recommended vehicles
    
    User->>VehicleCards: Click "View Details" or "Add to Cart"
    VehicleCards->>DetailPage: Navigate to vehicle page
    Note over User,DetailPage: Continue with purchase flow
```

## 5. Admin Panel & Vehicle Management Flow

```mermaid
graph TD
    AdminLogin([Admin Signs In]) --> CheckRole{Is Admin Role?}
    CheckRole -->|No| AccessDenied[Access Denied - Redirect Home]
    CheckRole -->|Yes| AdminDashboard[Admin Dashboard]
    
    AdminDashboard --> ViewStats[View Statistics]
    ViewStats --> TotalVehicles[Total Vehicles Count]
    ViewStats --> TotalOrders[Total Orders]
    ViewStats --> TotalInquiries[Total Inquiries]
    ViewStats --> RevenueStats[Revenue Overview]
    
    AdminDashboard --> ManageVehicles[Manage Vehicles]
    AdminDashboard --> ManageOrders[Manage Orders]
    AdminDashboard --> ManageInquiries[Manage Inquiries]
    
    ManageVehicles --> VehicleList[View Vehicle List]
    VehicleList --> VehicleActions{Action?}
    VehicleActions -->|Add New| AddVehicleForm[Add Vehicle Form]
    VehicleActions -->|Edit| EditVehicleForm[Edit Vehicle Form]
    VehicleActions -->|Delete| ConfirmDelete{Confirm?}
    ConfirmDelete -->|Yes| DeleteVehicle[Delete from Firestore]
    ConfirmDelete -->|No| VehicleList
    
    AddVehicleForm --> ValidateForm{Valid Data?}
    ValidateForm -->|No| ShowErrors[Show Validation Errors]
    ShowErrors --> AddVehicleForm
    ValidateForm -->|Yes| UploadImages[Upload Images to Storage]
    UploadImages --> SaveVehicle[Save to Firestore]
    SaveVehicle --> Success[Success Toast]
    Success --> VehicleList
    
    EditVehicleForm --> LoadVehicle[Load Vehicle Data]
    LoadVehicle --> EditForm[Display Pre-filled Form]
    EditForm --> UpdateVehicle[Update in Firestore]
    UpdateVehicle --> VehicleList
    
    ManageOrders --> OrdersList[View All Orders]
    OrdersList --> UpdateStatus[Update Order Status]
    UpdateStatus --> OrderStatusOptions{New Status?}
    OrderStatusOptions --> Pending[Pending]
    OrderStatusOptions --> Confirmed[Confirmed]
    OrderStatusOptions --> Completed[Completed]
    OrderStatusOptions --> Cancelled[Cancelled]
    
    ManageInquiries --> InquiriesList[View All Inquiries]
    InquiriesList --> UpdateInquiryStatus[Update Inquiry Status]
    UpdateInquiryStatus --> InquiryStatusOptions{New Status?}
    InquiryStatusOptions --> New[New]
    InquiryStatusOptions --> Responded[Responded]
    InquiryStatusOptions --> Closed[Closed]
    
    style AdminLogin fill:#10B981
    style AdminDashboard fill:#3B82F6
    style ManageVehicles fill:#8B5CF6
    style ManageOrders fill:#F59E0B
    style ManageInquiries fill:#EC4899
```

## 6. User Preference Tracking & Relevance System

```mermaid
graph TD
    UserAction([User Browses Site]) --> ActionType{Action Type?}
    
    ActionType -->|Views Vehicle| TrackView[Track Vehicle View]
    ActionType -->|Searches| TrackSearch[Track Search Query]
    ActionType -->|Applies Filters| TrackFilters[Track Filter Preferences]
    ActionType -->|Adds Favorite| TrackFavorite[Track Favorite]
    
    TrackView --> UpdatePrefs1[Update viewedVehicles array]
    TrackSearch --> UpdatePrefs2[Update searchHistory array]
    TrackFilters --> UpdatePrefs3[Update preferredMakes/bodyStyles]
    TrackFavorite --> UpdatePrefs4[Update favorites array]
    
    UpdatePrefs1 --> SaveToFirestore[Save to Firestore user document]
    UpdatePrefs2 --> SaveToFirestore
    UpdatePrefs3 --> SaveToFirestore
    UpdatePrefs4 --> SaveToFirestore
    
    SaveToFirestore --> PreferencesStored[(User Preferences Stored)]
    
    PreferencesStored --> UserSortsRelevance{User Sorts by Relevance?}
    UserSortsRelevance -->|Yes| LoadPreferences[Load User Preferences from Firestore]
    UserSortsRelevance -->|No| StandardSort[Use Standard Sort]
    
    LoadPreferences --> LoadFavorites[Load Favorite Vehicles]
    LoadFavorites --> CalculateRelevance[Calculate Relevance Scores]
    
    CalculateRelevance --> TryAI{OpenAI API Available?}
    TryAI -->|Yes| AICalculation[AI-Based Calculation]
    TryAI -->|No| WeightedAlgo[Weighted Algorithm]
    
    AICalculation --> BuildContext[Build context with user history]
    BuildContext --> SendToOpenAI[Send to GPT-3.5-turbo]
    SendToOpenAI --> GetAIScores[Get relevance scores 0-100]
    GetAIScores --> ApplyScores[Apply scores to vehicles]
    
    WeightedAlgo --> MakeMatch[Calculate Make Match 30%]
    MakeMatch --> BodyStyleMatch[Calculate Body Style Match 20%]
    BodyStyleMatch --> PriceMatch[Calculate Price Match 20%]
    PriceMatch --> FavoritesSimilarity[Calculate Favorites Similarity 25%]
    FavoritesSimilarity --> SearchMatch[Calculate Search Match 5%]
    SearchMatch --> TotalScore[Sum to Total Score 0-100]
    TotalScore --> ApplyScores
    
    ApplyScores --> SortByScore[Sort Vehicles by Score DESC]
    SortByScore --> DisplayResults[Display Personalized Results]
    DisplayResults --> ShowBadge[Show 'Personalized for you' badge]
    
    StandardSort --> DisplayStandard[Display Standard Sorted Results]

    style UserAction fill:#10B981
    style PreferencesStored fill:#3B82F6
    style AICalculation fill:#8B5CF6
    style WeightedAlgo fill:#F59E0B
    style DisplayResults fill:#EC4899
```

## 7. Complete Data Flow Architecture

```mermaid
graph LR
    subgraph "Frontend Components"
        Pages[Pages]
        Components[Components]
        UI[UI Components]
    end
    
    subgraph "State Management"
        Auth[Auth Context]
        Cart[Cart Context]
        Fav[Favorites Context]
        Chat[Chat Context]
        Prefs[User Preferences]
    end
    
    subgraph "Services Layer"
        FirestoreLib[Firestore Service]
        AuthLib[Auth Service]
        StorageLib[Storage Service]
        ChatbotLib[Chatbot Service]
        OpenAILib[OpenAI Service]
        RelevanceLib[Relevance Service]
        UserPrefLib[User Preferences Service]
    end
    
    subgraph "Firebase Backend"
        FireAuth[Firebase Authentication]
        Firestore[(Cloud Firestore)]
        FireStorage[(Firebase Storage)]
    end
    
    subgraph "External APIs"
        OpenAI[OpenAI GPT-3.5]
    end
    
    Pages --> Components
    Components --> UI
    Components --> Auth
    Components --> Cart
    Components --> Fav
    Components --> Chat
    Components --> Prefs
    
    Auth --> AuthLib
    Cart --> FirestoreLib
    Fav --> FirestoreLib
    Chat --> ChatbotLib
    Chat --> FirestoreLib
    Prefs --> UserPrefLib
    
    ChatbotLib --> OpenAILib
    OpenAILib --> OpenAI
    
    AuthLib --> FireAuth
    FirestoreLib --> Firestore
    StorageLib --> FireStorage
    UserPrefLib --> Firestore
    RelevanceLib --> OpenAILib
    
    Firestore -.->|Users| UserData[User Profiles]
    Firestore -.->|Vehicles| VehicleData[Vehicle Inventory]
    Firestore -.->|Orders| OrderData[Order Records]
    Firestore -.->|Inquiries| InquiryData[Customer Inquiries]
    Firestore -.->|Preferences| PrefData[User Preferences]
    
    FireStorage -.->|Images| VehicleImages[Vehicle Photos]

    style Pages fill:#4F46E5
    style Firestore fill:#FFA000
    style OpenAI fill:#10A37F
    style Auth fill:#3B82F6
```

## 8. Technology Stack Overview

```mermaid
graph TB
    subgraph "Frontend Stack"
        React[React 18]
        TS[TypeScript 5]
        Vite[Vite 5]
        Router[React Router v6]
        TailwindCSS[Tailwind CSS]
        ShadCN[ShadCN UI]
        RHF[React Hook Form]
        Zod[Zod Validation]
    end
    
    subgraph "State & Context"
        ContextAPI[Context API]
        CustomHooks[Custom Hooks]
        LocalStorage[LocalStorage]
    end
    
    subgraph "Backend Services"
        FirebaseAuth[Firebase Auth]
        Firestore[Cloud Firestore]
        Storage[Firebase Storage]
        Hosting[Firebase Hosting]
    end
    
    subgraph "AI & ML"
        OpenAI[OpenAI GPT-3.5]
        Relevance[Relevance Scoring]
        NLP[Natural Language Processing]
    end
    
    subgraph "Testing"
        Vitest[Vitest]
        RTL[React Testing Library]
        Jest[Jest DOM]
    end
    
    subgraph "Dev Tools"
        ESLint[ESLint]
        Git[Git]
        NPM[NPM]
    end
    
    React --> TS
    React --> Vite
    React --> Router
    React --> TailwindCSS
    TailwindCSS --> ShadCN
    React --> RHF
    RHF --> Zod
    
    React --> ContextAPI
    ContextAPI --> CustomHooks
    CustomHooks --> LocalStorage
    
    ContextAPI --> FirebaseAuth
    ContextAPI --> Firestore
    ContextAPI --> Storage
    Vite --> Hosting
    
    CustomHooks --> OpenAI
    CustomHooks --> Relevance
    OpenAI --> NLP
    
    React --> Vitest
    Vitest --> RTL
    RTL --> Jest

    style React fill:#61DAFB
    style Firestore fill:#FFA000
    style OpenAI fill:#10A37F
    style TailwindCSS fill:#06B6D4
```

## Key Features Summary

### ✅ Implemented Features:
1. **User Authentication** - Email/Password + Google OAuth
2. **Vehicle Inventory** - Browse, search, filter, sort (including AI relevance)
3. **Vehicle Details** - Image gallery, specs, contact form
4. **Shopping Cart** - Add/remove items, persistent storage
5. **Favorites** - Wishlist with Firestore sync
6. **Checkout Flow** - Multi-step form with validation
7. **Order Management** - User order history
8. **Admin Panel** - Full CRUD for vehicles, orders, inquiries
9. **User Preferences** - Auto-tracking of views, searches, filters
10. **AI Relevance Sorting** - Personalized recommendations (OpenAI + Algorithm)
11. **AI Chatbot** - Conversational assistant for vehicle discovery
12. **Sell/Trade Page** - Vehicle submission form
13. **Financing Page** - Payment calculator with pre-approval
14. **Mobile Responsive** - Optimized for all devices
15. **Error Handling** - Comprehensive error boundaries and fallbacks

### 📊 Database Collections (Firestore):
- `users` - User profiles with roles and preferences
- `vehicles` - Vehicle inventory
- `orders` - Purchase orders
- `inquiries` - Customer inquiries

### 🔐 Security:
- Firebase Authentication
- Role-based access control (customer/admin)
- Firestore security rules
- Storage security rules
- Protected routes (client-side)

### 🚀 Performance:
- Code splitting (React lazy loading)
- Image lazy loading
- Optimized bundle size (~500KB)
- Cached user preferences
- Efficient Firestore queries

