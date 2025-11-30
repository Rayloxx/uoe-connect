const fs = require('fs');
const path = require('path');

// Simple JSON file as database
const dbPath = path.join(process.cwd(), 'data', 'profiles.json');

// Ensure data directory exists
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize sample profiles if they don't exist
const sampleProfiles = [
    {
        id: '1',
        name: 'John Kamau',
        course: 'Computer Science',
        bio: 'Tech enthusiast and basketball player. Looking for someone to share campus adventures with.',
        interests: ['Coding', 'Basketball', 'Music', 'Travel'],
        type: 'serious-relationship',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: false,
        university: 'University of Eldoret'
    },
    {
        id: '2',
        name: 'Sarah Wanjiku',
        course: 'Business Administration',
        bio: 'Ambitious business student who loves reading and outdoor activities.',
        interests: ['Reading', 'Hiking', 'Business', 'Photography'],
        type: 'casual-dating',
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: true,
        university: 'University of Eldoret'
    },
    {
        id: '3',
        name: 'David Kiprop',
        course: 'Engineering',
        bio: 'Engineering student passionate about innovation and technology.',
        interests: ['Engineering', 'Technology', 'Sports', 'Music'],
        type: 'friendship',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: false,
        university: 'University of Eldoret'
    },
    {
        id: '4',
        name: 'Grace Akinyi',
        course: 'Medicine',
        bio: 'Future doctor who enjoys helping others and exploring new places.',
        interests: ['Medicine', 'Travel', 'Dancing', 'Volunteering'],
        type: 'serious-relationship',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: true,
        university: 'University of Eldoret'
    },
    {
        id: '5',
        name: 'Mike Omondi',
        course: 'Law',
        bio: 'Law student with a passion for justice and public speaking.',
        interests: ['Debate', 'Politics', 'Reading', 'Swimming'],
        type: 'casual-dating',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: false,
        university: 'University of Eldoret'
    },
    {
        id: '6',
        name: 'Lucy Muthoni',
        course: 'Education',
        bio: 'Future educator who loves working with children and creative activities.',
        interests: ['Teaching', 'Art', 'Cooking', 'Nature'],
        type: 'study-partner',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: false,
        university: 'University of Eldoret'
    },
    {
        id: '7',
        name: 'Brian Maina',
        course: 'Agriculture',
        bio: 'Agriculture student passionate about sustainable farming and environmental conservation.',
        interests: ['Farming', 'Environment', 'Sports', 'Technology'],
        type: 'open-to-anything',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: true,
        university: 'University of Eldoret'
    },
    {
        id: '8',
        name: 'Esther Njeri',
        course: 'Tourism Management',
        bio: 'Love exploring new cultures and destinations. Looking for a travel partner!',
        interests: ['Travel', 'Photography', 'Culture', 'Adventure'],
        type: 'friendship',
        image: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: false,
        university: 'University of Eldoret'
    },
    {
        id: '9',
        name: 'Kevin Otieno',
        course: 'Computer Science',
        bio: 'Tech geek and part-time musician. Always up for coding sessions or jam sessions.',
        interests: ['Programming', 'Music', 'Gaming', 'AI'],
        type: 'study-partner',
        image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: true,
        university: 'University of Eldoret'
    },
    {
        id: '10',
        name: 'Mercy Adhiambo',
        course: 'Nursing',
        bio: 'Compassionate nursing student who enjoys helping others and outdoor activities.',
        interests: ['Healthcare', 'Running', 'Reading', 'Volunteering'],
        type: 'serious-relationship',
        image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        isActive: true,
        isPremium: false,
        university: 'University of Eldoret'
    }
];

exports.handler = async function(event, context) {
    // Enable CORS
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE'
    };

    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: ''
        };
    }

    try {
        // Initialize database if it doesn't exist
        if (!fs.existsSync(dbPath)) {
            fs.writeFileSync(dbPath, JSON.stringify(sampleProfiles, null, 2));
        }

        // Read current profiles
        let profiles = [];
        if (fs.existsSync(dbPath)) {
            const data = fs.readFileSync(dbPath, 'utf8');
            profiles = JSON.parse(data);
        }

        if (event.httpMethod === 'GET') {
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(profiles)
            };
        }

        if (event.httpMethod === 'POST') {
            const newProfile = JSON.parse(event.body);
            newProfile.id = Date.now().toString();
            profiles.push(newProfile);
            
            fs.writeFileSync(dbPath, JSON.stringify(profiles, null, 2));
            
            return {
                statusCode: 201,
                headers,
                body: JSON.stringify(newProfile)
            };
        }

        if (event.httpMethod === 'PUT') {
            const updatedProfile = JSON.parse(event.body);
            const index = profiles.findIndex(p => p.id === updatedProfile.id);
            
            if (index !== -1) {
                profiles[index] = { ...profiles[index], ...updatedProfile };
                fs.writeFileSync(dbPath, JSON.stringify(profiles, null, 2));
                
                return {
                    statusCode: 200,
                    headers,
                    body: JSON.stringify(profiles[index])
                };
            }
            
            return {
                statusCode: 404,
                headers,
                body: JSON.stringify({ error: 'Profile not found' })
            };
        }

        if (event.httpMethod === 'DELETE') {
            const { id } = JSON.parse(event.body);
            const index = profiles.findIndex(p => p.id === id);
            
            if (index !== -1) {
                profiles.splice(index, 1);
                fs.writeFileSync(dbPath, JSON.stringify(profiles, null, 2));
                
                return {
                    statusCode: 200,
                    headers,
                    body: JSON.stringify({ message: 'Profile deleted' })
                };
            }
            
            return {
                statusCode: 404,
                headers,
                body: JSON.stringify({ error: 'Profile not found' })
            };
        }

        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({ error: 'Method not allowed' })
        };

    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message })
        };
    }
};