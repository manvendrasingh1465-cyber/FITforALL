import React, { useState, useEffect, useMemo } from 'react';
import {
  Dumbbell,
  ListOrdered,
  Apple,
  TrendingUp,
  BookOpen,
  Users,
  Search,
  Clock,
  Flame,
  Sparkles,
  Home as HomeIcon,
  Check,
  ArrowRight,
  X,
  Award,
  Plus,
  Trash2,
  Save
} from 'lucide-react';
import { ScreenName, TransitionType, WorkoutItem, SportItem, Exercise, SetInfo } from '../types';

interface ExploreWorkoutsScreenProps {
  onNavigate: (screen: ScreenName, transition: TransitionType) => void;
  initialTab?: 'workouts' | 'exercises';
}

const sampleWorkouts: WorkoutItem[] = [
  {
    id: 'w1',
    title: 'Foundation Kettlebell Flow',
    duration: '20 min',
    durationCategory: '15-30 min',
    difficulty: 'Beginner',
    category: 'Full Body',
    calories: 250,
    equipment: 'Kettlebells',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Kettlebell Halos',
        repsSets: '3 sets x 10 reps',
        focus: 'Shoulder Mobility & Core',
        description: 'Circumnavigate the head with the kettlebell to unlock shoulder joints and activate core walls.'
      },
      {
        name: 'Kettlebell Goblet Squats',
        repsSets: '3 sets x 12 reps',
        focus: 'Quad & Hip Depth',
        description: 'Hold the bell close to chest and sink deep into a squat to target legs and open hips.'
      },
      {
        name: 'Kettlebell Swings',
        repsSets: '4 sets x 15 reps',
        focus: 'Posterior Hips & Glutes',
        description: 'Hinge forward at hips and explosively snap forward using glute contraction.'
      },
      {
        name: 'Kettlebell Clean and Press',
        repsSets: '3 sets x 8 reps per side',
        focus: 'Unilateral Upper Drive',
        description: 'Pull kettlebell to shoulder rack position and press directly overhead.'
      },
      {
        name: 'Kettlebell Turkish Get-ups',
        repsSets: '2 sets x 3 reps per side',
        focus: 'Full Body Joint Stability',
        description: 'Perform transitions from lying down to standing up while maintaining vertical kettlebell lock.'
      }
    ]
  },
  {
    id: 'w2',
    title: '30-Minute Full Body Burn',
    duration: '30 min',
    durationCategory: '15-30 min',
    difficulty: 'Intermediate',
    category: 'HIIT',
    calories: 400,
    equipment: 'None (Bodyweight)',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Jumping Jacks Warmup',
        repsSets: '3 sets x 45 seconds',
        focus: 'Cardio Activation',
        description: 'Accelerates heart rate and improves total body blood flow before working sets.'
      },
      {
        name: 'Speed Bodyweight Squats',
        repsSets: '3 sets x 15 reps',
        focus: 'Quads & Aerobic Drive',
        description: 'Perform squats with rapid pace while maintaining posture and flat heels.'
      },
      {
        name: 'Strict Bodyweight Push-ups',
        repsSets: '3 sets x 12 reps',
        focus: 'Chest, Shoulders & Core',
        description: 'Maintains flat plank alignment while dropping chest to touch the floor.'
      },
      {
        name: 'Alternating Reverse Lunges',
        repsSets: '3 sets x 10 reps per leg',
        focus: 'Hip Control & Single-Leg Balance',
        description: 'Step backward to reduce knee strain, loading the front leg glute muscles.'
      },
      {
        name: 'Mountain Climbers',
        repsSets: '4 sets x 30 seconds',
        focus: 'High Intensity Core & Cardio',
        description: 'Drive knees rapidly to chest from push-up posture without elevating hips.'
      },
      {
        name: 'Bicycle Crunches',
        repsSets: '3 sets x 20 reps',
        focus: 'Oblique & Abs Separation',
        description: 'Rotate elbow to opposite knee while extending the alternate leg straight.'
      }
    ]
  },
  {
    id: 'w2_1',
    title: 'Tabata Cardio Explosion',
    duration: '20 min',
    durationCategory: '15-30 min',
    difficulty: 'Advanced',
    category: 'HIIT',
    calories: 320,
    equipment: 'None (Bodyweight)',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Explosive Burpees',
        repsSets: '4 sets x 20 sec work / 10 sec rest',
        focus: 'Anaerobic Peak',
        description: 'Drop chest to floor and jump up explosively, driving through full-body extension.'
      },
      {
        name: 'High Knees Sprint',
        repsSets: '4 sets x 20 sec work / 10 sec rest',
        focus: 'Cardio Sprint Speed',
        description: 'Run on spot pulling knees up past hips at maximal sprint speed.'
      },
      {
        name: 'Fast-Paced Mountain Climbers',
        repsSets: '4 sets x 20 sec work / 10 sec rest',
        focus: 'Plank Cardio & Shoulder Endurance',
        description: 'Drive knees rapidly to chest while maintaining strong push-up frame.'
      },
      {
        name: 'Tuck Jumps',
        repsSets: '4 sets x 20 sec work / 10 sec rest',
        focus: 'Vertical Plyometric Power',
        description: 'Leap as high as possible, pulling knees up to chest mid-air.'
      },
      {
        name: 'Speed Plank Jacks',
        repsSets: '4 sets x 20 sec work / 10 sec rest',
        focus: 'Core Stability & Cardio',
        description: 'Hop feet in and out in push-up stance, bracing core from dropping.'
      }
    ]
  },
  {
    id: 'w2_2',
    title: 'Dumbbell HIIT Thruster',
    duration: '30 min',
    durationCategory: '15-30 min',
    difficulty: 'Intermediate',
    category: 'HIIT',
    calories: 420,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Dumbbell Thrusters',
        repsSets: '4 sets x 40 sec work / 20 sec rest',
        focus: 'Compound Push Power',
        description: 'Perform a deep front squat and drive weights directly overhead on rise.'
      },
      {
        name: 'Dumbbell Renegade Rows',
        repsSets: '4 sets x 40 sec work / 20 sec rest',
        focus: 'Back & Core Anti-Rotation',
        description: 'Perform row from pushup stance, alternate arms without twisting hips.'
      },
      {
        name: 'Dumbbell Goblet Squat Jumps',
        repsSets: '4 sets x 40 sec work / 20 sec rest',
        focus: 'Lower Power & Force Rate',
        description: 'Hold dumbbell at chest and squat, launching upward into a jump at top.'
      },
      {
        name: 'Dumbbell Push Press',
        repsSets: '4 sets x 40 sec work / 20 sec rest',
        focus: 'Shoulder Power & Leg Drive',
        description: 'Dip legs slightly and drive dumbbells overhead, utilizing leg kinetic drive.'
      },
      {
        name: 'Unilateral Suitcase Carries',
        repsSets: '3 sets x 30 sec per arm',
        focus: 'Lateral Core & Grip',
        description: 'Walk carrying single dumbbell on one side, resisting lateral bending.'
      }
    ]
  },
  {
    id: 'w2_3',
    title: 'Core HIIT & Abs Blaster',
    duration: '15 min',
    durationCategory: '< 15 min',
    difficulty: 'Beginner',
    category: 'HIIT',
    calories: 180,
    equipment: 'None (Bodyweight)',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Rapid Bicycle Crunches',
        repsSets: '3 sets x 30 sec work / 15 sec rest',
        focus: 'Oblique Dynamic Speed',
        description: 'Twist torso rapidly to connect elbow with opposite knee, keeping feet elevated.'
      },
      {
        name: 'Plank Climbers (In-and-Out)',
        repsSets: '3 sets x 30 sec work / 15 sec rest',
        focus: 'Abdominal Bracing Cardio',
        description: 'From forearm plank, hop feet forward and back, pulling core tight.'
      },
      {
        name: 'V-Up Tuck-Ins',
        repsSets: '3 sets x 30 sec work / 15 sec rest',
        focus: 'Lower & Upper Abs Compression',
        description: 'Lying flat, bring chest and knees together into a tight ball, extending on drop.'
      },
      {
        name: 'Seated Russian Twists',
        repsSets: '3 sets x 30 sec work / 15 sec rest',
        focus: 'Lateral Rotational Torque',
        description: 'Rotate hands side-to-side quickly from a V-sit hold position.'
      },
      {
        name: 'Plank Flutter Kicks',
        repsSets: '3 sets x 30 sec work / 15 sec rest',
        focus: 'Lower Abdominal Compression',
        description: 'From forearm plank, kick feet up and down repeatedly close to floor.'
      }
    ]
  },
  {
    id: 'w3',
    title: 'Morning Mobility Routine',
    duration: '15 min',
    durationCategory: '< 15 min',
    difficulty: 'All Levels',
    category: 'Mobility',
    calories: 120,
    isRecommended: true,
    equipment: 'None (Bodyweight)',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Cat-Cow Flow',
        repsSets: '2 sets x 10 reps',
        focus: 'Spine Decompression',
        description: 'Alternately arch and round the back to activate spinal fluid flow and posture.'
      },
      {
        name: 'World\'s Greatest Stretch',
        repsSets: '3 sets x 5 reps each side',
        focus: 'Thoracic & Hip Mobility',
        description: 'Step into a deep lunge, rotate arm to sky, and stretch hamstrings on return.'
      },
      {
        name: 'Downward Dog to Lizard Flow',
        repsSets: '2 sets x 8 reps each side',
        focus: 'Calves, Hamstrings & Adductors',
        description: 'Move from downward dog posture directly into a deep runner\'s lunge, relaxing hips.'
      },
      {
        name: 'Banded Shoulder Dislocates',
        repsSets: '3 sets x 10 reps',
        focus: 'Shoulder Girdle Mobility',
        description: 'Hold band wide and rotate arms overhead to back body, keeping elbows straight.'
      },
      {
        name: 'Extended Child\'s Pose',
        repsSets: '1 set x 60 seconds',
        focus: 'Lat Relaxation & Hip Opening',
        description: 'Reach hands far forward while sinking hips back onto heels, breathing deeply.'
      }
    ]
  },
  {
    id: 'w4',
    title: 'Heavy Upper Hypertrophy',
    duration: '45 min',
    durationCategory: '45+ min',
    difficulty: 'Advanced',
    category: 'Upper Body',
    calories: 450,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Flat Dumbbell Bench Press',
        repsSets: '4 sets x 8 reps',
        focus: 'Chest Hypertrophy',
        description: 'Press heavy dumbbells vertically, squeezing chest at peak contraction.'
      },
      {
        name: 'Incline Dumbbell Rows',
        repsSets: '4 sets x 10 reps',
        focus: 'Upper Back & Rhomboids',
        description: 'Lie chest-down on incline bench and pull weights to hips, contracting shoulder blades.'
      },
      {
        name: 'Seated Dumbbell Shoulder Press',
        repsSets: '3 sets x 8 reps',
        focus: 'Deltoid Thickness',
        description: 'Maintain strict upright posture and drive weights directly overhead.'
      },
      {
        name: 'Dumbbell Lateral Raises',
        repsSets: '3 sets x 12 reps',
        focus: 'Lateral Shoulder Width',
        description: 'Raise arms to side parallel to floor, leading with the elbows for isolation.'
      },
      {
        name: 'Standing Dumbbell Bicep Curls',
        repsSets: '3 sets x 12 reps',
        focus: 'Biceps Peak',
        description: 'Perform alternate curls, twisting wrist upward at peak contraction.'
      },
      {
        name: 'Overhead Dumbbell Tricep Extension',
        repsSets: '3 sets x 10 reps',
        focus: 'Tricep Long Head',
        description: 'Hold dumbbell vertically overhead and lower behind neck, driving up through tricep extension.'
      }
    ]
  },
  {
    id: 'w5',
    title: 'Absolute Strength Builder',
    duration: '45 min',
    durationCategory: '45+ min',
    difficulty: 'Advanced',
    category: 'Strength',
    calories: 450,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Dumbbell Goblet Squats',
        repsSets: '4 sets x 8 reps',
        focus: 'Quad & Glute Power',
        description: 'Sink deep holding a heavy dumbbell at chest height to target lower body strength.'
      },
      {
        name: 'Dumbbell Romanian Deadlifts',
        repsSets: '4 sets x 8 reps',
        focus: 'Posterior Chain & Hamstrings',
        description: 'Hinge back at the hips, keeping back flat, stretching and strengthening hamstrings.'
      },
      {
        name: 'Dumbbell Floor Press',
        repsSets: '4 sets x 8 reps',
        focus: 'Horizontal Pressing',
        description: 'Press heavy dumbbells upwards from floor to build chest, tricep, and shoulder stability.'
      },
      {
        name: 'Dumbbell Single-Arm Rows',
        repsSets: '4 sets x 10 reps',
        focus: 'Unilateral Upper Back',
        description: 'Row dumbbell towards hip bone, focusing on lat and rhomboid contraction.'
      },
      {
        name: 'Dumbbell Farmer\'s Carry',
        repsSets: '3 sets x 40 meters',
        focus: 'Grip & Core Endurance',
        description: 'Carry heavy dumbbells in each hand while walking with tall, braced posture.'
      }
    ]
  },
  {
    id: 'w6',
    title: 'Core Sculpt & Stability',
    duration: '15 min',
    durationCategory: '< 15 min',
    difficulty: 'Beginner',
    category: 'Core',
    calories: 150,
    equipment: 'None (Bodyweight)',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Strict Plank Hold',
        repsSets: '3 sets x 45 seconds',
        focus: 'Abdominal Bracing',
        description: 'Maintain parallel straight line from head to heels, tucking pelvis slightly.'
      },
      {
        name: 'Alternating Bird-Dog',
        repsSets: '3 sets x 12 reps each side',
        focus: 'Posterior Cross-Chain Core',
        description: 'Extend opposite arm and leg simultaneously while maintaining level hips.'
      },
      {
        name: 'Deadbugs with Bracing',
        repsSets: '3 sets x 12 reps each side',
        focus: 'Anti-Extension Stability',
        description: 'Press lower back into floor and slowly lower opposite limbs without arching spine.'
      },
      {
        name: 'Seated Russian Twists',
        repsSets: '3 sets x 20 reps',
        focus: 'Oblique Dynamic Control',
        description: 'Rotate torso side to side, tapping floor with hands while keeping feet off ground.'
      },
      {
        name: 'Side Plank Stability Hold',
        repsSets: '3 sets x 30 seconds each side',
        focus: 'Lateral Abdominal Stabilizers',
        description: 'Hold body sideways on one forearm, pushing hips high to engage obliques.'
      }
    ]
  },
  {
    id: 'w7',
    title: 'Lower Body Power Flow',
    duration: '30 min',
    durationCategory: '15-30 min',
    difficulty: 'Intermediate',
    category: 'Lower Body',
    calories: 350,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Bulgarian Split Squats',
        repsSets: '3 sets x 10 reps per leg',
        focus: 'Unilateral Quadricep Power',
        description: 'Elevate rear foot on bench and lower back knee down, loading front thigh and glutes.'
      },
      {
        name: 'Dumbbell Glute Bridges',
        repsSets: '3 sets x 15 reps',
        focus: 'Hip Extension Strength',
        description: 'Rest dumbbell on pelvis and drive hips to sky, contracting glutes at peak.'
      },
      {
        name: 'Standing Calf Raises',
        repsSets: '3 sets x 15 reps',
        focus: 'Ankle Stability & Calves',
        description: 'Hold dumbbells at sides and press up on toes, holding contraction at top.'
      },
      {
        name: 'Dumbbell Side Lunges',
        repsSets: '3 sets x 10 reps per side',
        focus: 'Frontal Plane Agility & Glutes',
        description: 'Step laterally, sinking hips back and bending working knee while keeping opposite leg straight.'
      },
      {
        name: 'Dumbbell Goblet Squat Slow Tempo',
        repsSets: '4 sets x 12 reps',
        focus: 'Under-Tension Lower Body Burn',
        description: 'Perform squats with a 3-second descent to maximize quad fiber recruitment.'
      }
    ]
  },
  {
    id: 'w8',
    title: 'Upper Body Hypertrophy Push',
    duration: '35 min',
    durationCategory: '30-45 min',
    difficulty: 'Intermediate',
    category: 'Strength',
    calories: 380,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Incline Dumbbell Press',
        repsSets: '4 sets x 10 reps',
        focus: 'Upper Chest Fiber Recruitment',
        description: 'Set bench to 30-degree incline and press dumbbells vertically, focusing on upper chest contraction.'
      },
      {
        name: 'Seated Dumbbell Shoulder Press',
        repsSets: '3 sets x 12 reps',
        focus: 'Anterior Deltoids & Frame',
        description: 'Sit fully upright and press dumbbells from ear-level straight overhead, control descent.'
      },
      {
        name: 'Dumbbell Lateral Raises',
        repsSets: '3 sets x 15 reps',
        focus: 'Medial Deltoid Cap',
        description: 'Raise arms out to sides with slight forward angle to sculpt shoulder width.'
      },
      {
        name: 'Dumbbell Overhead Tricep Extension',
        repsSets: '3 sets x 12 reps',
        focus: 'Triceps Long Head Builder',
        description: 'Hold single heavy dumbbell with both hands overhead and lower deep behind neck.'
      },
      {
        name: 'Strict Bodyweight Push-ups',
        repsSets: '3 sets x maximum reps',
        focus: 'Chest & Tricep Burnout',
        description: 'Perform slow, quality push-ups to failure at end of training to empty glycogen stores.'
      }
    ]
  },
  {
    id: 'w9',
    title: 'Posterior Chain & Pull Focus',
    duration: '40 min',
    durationCategory: '30-45 min',
    difficulty: 'Intermediate',
    category: 'Strength',
    calories: 410,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Dumbbell Romanian Deadlifts',
        repsSets: '4 sets x 10 reps',
        focus: 'Hamstring & Glute Load',
        description: 'Hinge back at the hips with soft knees, keeping dumbbells close to shins to load posterior chain.'
      },
      {
        name: 'Incline Bench Chest-Supported Rows',
        repsSets: '4 sets x 10 reps',
        focus: 'Mid-Back Rhomboids & Lats',
        description: 'Lie face-down on incline bench and pull dumbbells up, squeezing shoulder blades together.'
      },
      {
        name: 'Standing Dumbbell Bicep Curls',
        repsSets: '3 sets x 12 reps',
        focus: 'Biceps Brachii Mass',
        description: 'Perform supinated dumbbell curls, turning wrist upward as you lift for maximum peak.'
      },
      {
        name: 'Incline Bench Rear Deltoid Flyes',
        repsSets: '3 sets x 15 reps',
        focus: 'Posterior Shoulder Profile',
        description: 'Perform reverse flyes chest-supported on incline bench to isolate posterior deltoids.'
      },
      {
        name: 'Single-Leg Glute Bridges',
        repsSets: '3 sets x 12 reps per leg',
        focus: 'Unilateral Posterior Control',
        description: 'Lying flat on floor, drive hip up using one leg while maintaining level pelvis.'
      }
    ]
  },
  {
    id: 'w10',
    title: 'Hip & Lower Back Opening',
    duration: '20 min',
    durationCategory: '15-30 min',
    difficulty: 'Beginner',
    category: 'Mobility',
    calories: 100,
    equipment: 'None (Bodyweight)',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: '90/90 Hip Swivels',
        repsSets: '3 sets x 10 reps each side',
        focus: 'Hip Internal & External Rotation',
        description: 'Sit with knees at 90-degree angles on floor and rotate hips from left to right.'
      },
      {
        name: 'World\'s Greatest Stretch',
        repsSets: '3 sets x 5 reps each side',
        focus: 'Thoracic & Hip Flexor Mobility',
        description: 'Perform a deep runner\'s lunge, rotate upper arm to sky, and stretch hamstring on return.'
      },
      {
        name: 'Lying Figure-4 Glute Stretch',
        repsSets: '2 sets x 45 seconds each side',
        focus: 'Deep Piriformis & Glute Opening',
        description: 'Cross ankle over opposite knee and pull thigh towards chest, breathing deeply.'
      },
      {
        name: 'Happy Baby Pose',
        repsSets: '1 set x 60 seconds',
        focus: 'Groin & Low Back Decompression',
        description: 'Hold outer edges of feet while lying on back and pull knees down towards armpits.'
      },
      {
        name: 'Deep Squat Hold with Arm Reach',
        repsSets: '3 sets x 30 seconds',
        focus: 'Deep Pelvic Opening & Upper Spine',
        description: 'Sit in deep squat, use elbows to push knees out, and reach alternating arms to sky.'
      }
    ]
  },
  {
    id: 'w11',
    title: 'Shoulder & Thoracic Flow',
    duration: '15 min',
    durationCategory: '< 15 min',
    difficulty: 'All Levels',
    category: 'Mobility',
    calories: 90,
    equipment: 'Resistance Bands',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Banded Pull-Aparts',
        repsSets: '3 sets x 15 reps',
        focus: 'Posterior Upper Back Activation',
        description: 'Hold band straight in front and pull arms out to sides, pinching shoulder blades.'
      },
      {
        name: 'Banded Shoulder Dislocates',
        repsSets: '3 sets x 10 reps',
        focus: 'Rotator Cuff & Shoulder Opening',
        description: 'Hold band wide and rotate arms overhead to back body, keeping elbows fully straight.'
      },
      {
        name: 'Lying Thread the Needle',
        repsSets: '2 sets x 10 reps each side',
        focus: 'Thoracic Rotational Range',
        description: 'From hands and knees, slide arm under torso to stretch upper back and shoulder.'
      },
      {
        name: 'Passive Wall Chest Stretch',
        repsSets: '2 sets x 30 seconds each side',
        focus: 'Pectoral Opening & Posture',
        description: 'Place forearm against wall corner and gently step forward to open anterior chest.'
      },
      {
        name: 'Slow Cat-Cow Posture Alignment',
        repsSets: '2 sets x 12 reps',
        focus: 'Segmented Spinal Articulation',
        description: 'Alternate between arching and rounding back, moving vertebra by vertebra.'
      }
    ]
  },
  {
    id: 'w12',
    title: 'Anti-Extension Core Challenge',
    duration: '20 min',
    durationCategory: '15-30 min',
    difficulty: 'Advanced',
    category: 'Core',
    calories: 180,
    equipment: 'None (Bodyweight)',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Hollow Body Hold',
        repsSets: '4 sets x 30 seconds',
        focus: 'Deep Abdominal Compression',
        description: 'Press lower back into floor, lift legs and upper back, holding banana-shaped curve.'
      },
      {
        name: 'Deadbugs with Band Tension',
        repsSets: '3 sets x 12 reps each side',
        focus: 'Lower Ab-Rib cage Lock',
        description: 'Hold looped resistance band between hands and alternate lower leg extensions without arching back.'
      },
      {
        name: 'Plank Shoulder Taps',
        repsSets: '3 sets x 20 reps',
        focus: 'Anti-Rotation Stability',
        description: 'Hold high plank and tap opposite shoulder without shifting hip alignment.'
      },
      {
        name: 'Full V-Ups',
        repsSets: '3 sets x 12 reps',
        focus: 'Dynamic Upper-Lower Ab Fold',
        description: 'Simultaneously lift torso and legs to touch toes in a V-shape, control descent.'
      },
      {
        name: 'Lying Leg Raises with Hip Lift',
        repsSets: '3 sets x 12 reps',
        focus: 'Lower Rectus Abdominis',
        description: 'Raise straight legs to 90 degrees and push hips slightly upward at top of range.'
      }
    ]
  },
  {
    id: 'w13',
    title: 'Oblique & Rotational Strength',
    duration: '15 min',
    durationCategory: '< 15 min',
    difficulty: 'Intermediate',
    category: 'Core',
    calories: 140,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Weighted Russian Twists',
        repsSets: '3 sets x 20 reps',
        focus: 'Transverse Abdominis Twist',
        description: 'Hold dumbbell at chest, elevate feet, and twist upper body side-to-side.'
      },
      {
        name: 'Dumbbell Diagonal Woodchoppers',
        repsSets: '3 sets x 10 reps each side',
        focus: 'Diagonal Rotational Torque',
        description: 'Pivot feet and lift dumbbell diagonally from knee up across opposite shoulder.'
      },
      {
        name: 'Dumbbell Lateral Side Bends',
        repsSets: '3 sets x 12 reps each side',
        focus: 'Quadratus Lumborum & Obliques',
        description: 'Hold single dumbbell and slide it down thigh, pulling back up using opposite side core.'
      },
      {
        name: 'Plank Hip Dips',
        repsSets: '3 sets x 20 reps',
        focus: 'Oblique Dynamic Control',
        description: 'From forearm plank, rotate hips to tap floor on alternate sides.'
      },
      {
        name: 'Side Plank Rotational Threading',
        repsSets: '3 sets x 10 reps each side',
        focus: 'Lateral Shoulder & Oblique Stability',
        description: 'Hold side plank, thread top arm under chest, and rotate back to vertical.'
      }
    ]
  },
  {
    id: 'w14',
    title: 'Shoulder & Tricep Sculpt',
    duration: '30 min',
    durationCategory: '15-30 min',
    difficulty: 'Intermediate',
    category: 'Upper Body',
    calories: 320,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Seated Arnold Press',
        repsSets: '4 sets x 10 reps',
        focus: 'Three-Dimensional Deltoids',
        description: 'Rotate palms outward as you press dumbbells overhead, returning with palms facing chest.'
      },
      {
        name: 'Dumbbell Lateral Raises (Lateral focus)',
        repsSets: '3 sets x 12 reps',
        focus: 'Shoulder Cap Width',
        description: 'Raise dumbbells to sides, keeping pinky fingers slightly higher than thumbs.'
      },
      {
        name: 'Dumbbell Front Raises',
        repsSets: '3 sets x 12 reps',
        focus: 'Anterior Deltoid Thickness',
        description: 'Raise dumbbells straight forward to shoulder height, controlling descent speed.'
      },
      {
        name: 'Dumbbell Tricep Kickbacks',
        repsSets: '3 sets x 12 reps',
        focus: 'Tricep Medial & Lateral Heads',
        description: 'Hinge forward, pin elbows to ribs, and extend forearms back, squeezing tricep.'
      },
      {
        name: 'Strict Diamond Push-ups',
        repsSets: '3 sets x 10 reps',
        focus: 'Tricep Lockout Force & Inner Chest',
        description: 'Place hands together in diamond pattern under chest and push body weight.'
      }
    ]
  },
  {
    id: 'w15',
    title: 'Back & Bicep Hypertrophy',
    duration: '35 min',
    durationCategory: '30-45 min',
    difficulty: 'Advanced',
    category: 'Upper Body',
    calories: 360,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Dumbbell Incline Chest-Supported Row',
        repsSets: '4 sets x 10 reps',
        focus: 'Lat Width & Lower Traps',
        description: 'Lie face-down on incline bench, pull elbows back, squeezing lats and lower traps.'
      },
      {
        name: 'Standing Dumbbell Hammer Curls',
        repsSets: '3 sets x 12 reps',
        focus: 'Brachialis & Forearm Thickness',
        description: 'Perform curls keeping palms facing each other to target brachioradialis.'
      },
      {
        name: 'Seated Dumbbell W-Curls',
        repsSets: '3 sets x 12 reps',
        focus: 'Biceps Short Head Peak',
        description: 'Curl dumbbells outward at 45-degree angle, forcing short inner biceps head activation.'
      },
      {
        name: 'Dumbbell Reverse Flyes',
        repsSets: '3 sets x 15 reps',
        focus: 'Posterior Deltoid Isolation',
        description: 'Hinge forward at hips and raise weights out to sides to target back of shoulder.'
      },
      {
        name: 'Single-Arm Dumbbell Row',
        repsSets: '4 sets x 8 reps per arm',
        focus: 'Unilateral Lat Load',
        description: 'Row dumbbell towards hip while bracing opposite hand on bench for back support.'
      }
    ]
  },
  {
    id: 'w16',
    title: 'Glute & Hamstring Developer',
    duration: '35 min',
    durationCategory: '30-45 min',
    difficulty: 'Intermediate',
    category: 'Lower Body',
    calories: 390,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Dumbbell Hip Thrusts on Bench',
        repsSets: '4 sets x 12 reps',
        focus: 'Gluteus Maximus Hypertrophy',
        description: 'Place upper back on bench, load dumbbell on hips, and drive pelvis to sky.'
      },
      {
        name: 'Dumbbell Romanian Deadlifts',
        repsSets: '4 sets x 10 reps',
        focus: 'Hamstring eccentric loading',
        description: 'Hinge hips back slowly, stretching hamstrings, before pulling back up to standing.'
      },
      {
        name: 'Single-Leg Glute Bridges',
        repsSets: '3 sets x 12 reps per leg',
        focus: 'Unilateral Hip Extension Stability',
        description: 'Lying flat, lift one leg to sky and push floor away with other foot, squeezing glute.'
      },
      {
        name: 'Dumbbell Sumo Squats',
        repsSets: '4 sets x 12 reps',
        focus: 'Inner Thigh Adductors & Glutes',
        description: 'Stand with wide stance, toes pointed out, and squat holding dumbbell down.'
      },
      {
        name: 'Dumbbell Walking Lunges',
        repsSets: '3 sets x 20 steps',
        focus: 'Lower Body Coordination & Balance',
        description: 'Walk forward lunging alternately, keeping front knee behind toe line.'
      }
    ]
  },
  {
    id: 'w17',
    title: 'Quad & Calf Focus',
    duration: '30 min',
    durationCategory: '15-30 min',
    difficulty: 'Advanced',
    category: 'Lower Body',
    calories: 360,
    equipment: 'Dumbbells',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    exercises: [
      {
        name: 'Dumbbell Goblet Squats',
        repsSets: '4 sets x 10 reps',
        focus: 'Quadriceps Hypertrophy',
        description: 'Squat deep holding dumbbell at chest, maintaining upright torso to load quads.'
      },
      {
        name: 'Dumbbell Step-Ups on Bench',
        repsSets: '3 sets x 10 reps per leg',
        focus: 'Unilateral Knee Extension Power',
        description: 'Step onto a tall bench with single leg, pushing through heel to stand fully.'
      },
      {
        name: 'Bulgarian Split Squats',
        repsSets: '3 sets x 8 reps per leg',
        focus: 'Quad Tear-Drop Vastus Medialis',
        description: 'Elevate rear foot on bench and drop back knee, loading front quad aggressively.'
      },
      {
        name: 'Dumbbell Standing Calf Raises',
        repsSets: '4 sets x 15 reps',
        focus: 'Calf Soleus & Gastrocnemius',
        description: 'Hold dumbbells at sides and raise heels off floor, squeeze calves at peak.'
      },
      {
        name: 'Static Wall Sit Hold',
        repsSets: '3 sets x 45 seconds',
        focus: 'Quad Isometric Endurance',
        description: 'Hold sitting posture against wall with thighs parallel to floor, bracing core.'
      }
    ]
  }
];

const sportsRoutines: SportItem[] = [
  {
    id: 's1',
    name: 'Wrestling Conditioning',
    tagline: 'Build unstoppable grip strength, core stability, and explosive power for takedowns.',
    image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80',
    calories: 550,
    duration: '45 min',
    focusAreas: ['Explosive Power', 'Grip Strength', 'Core Stability'],
    exercises: [
      {
        name: 'Barbell Deadlifts',
        repsSets: '4 sets x 5 reps',
        focus: 'Posterior Chain & Grip',
        description: 'Engages the entire back body and builds hand strength essential for controlling opponents.'
      },
      {
        name: 'Heavy Sandbag Carries',
        repsSets: '3 rounds x 50 meters',
        focus: 'Isometric Core Strength',
        description: 'Teaches functional core stabilization and grip endurance under constant load.'
      },
      {
        name: 'Sprawls with Medicine Ball Slam',
        repsSets: '4 sets x 12 reps',
        focus: 'Cardio & Takedown Defense',
        description: 'Simulates drop-to-ground takedown defense followed immediately by an explosive hip snap.'
      },
      {
        name: 'Kettlebell Clean and Press',
        repsSets: '3 sets x 10 reps each side',
        focus: 'Shoulder Power & Balance',
        description: 'Improves unilateral force transfer from legs to upper body.'
      },
      {
        name: 'Neck Bridges',
        repsSets: '3 sets x 30 seconds',
        focus: 'Neck Stability & Safety',
        description: 'Strengthens the neck musculature to prevent injury and support grappling postures.'
      }
    ]
  },
  {
    id: 's2',
    name: 'Football (Soccer) Agility & Stamina',
    tagline: 'Enhance your multi-directional speed, aerobic capacity, and lower body power.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    calories: 480,
    duration: '40 min',
    focusAreas: ['Agility & Speed', 'Stamina', 'Lower Body Power'],
    exercises: [
      {
        name: 'Agility Ladder Drills (In-and-Outs)',
        repsSets: '4 rounds x 30 seconds',
        focus: 'Footwork Quickness',
        description: 'Improves fast-twitch muscle fiber response and coordination on the pitch.'
      },
      {
        name: 'Bulgarian Split Squats',
        repsSets: '3 sets x 10 reps per leg',
        focus: 'Unilateral Leg Strength',
        description: 'Addresses leg imbalances and strengthens glutes/quads for explosive sprints and shooting.'
      },
      {
        name: 'Shuttle Run Intervals (10m/20m/30m)',
        repsSets: '5 sets x 1 min work (1 min rest)',
        focus: 'Anaerobic Conditioning',
        description: 'Simulates match-like acceleration and deceleration phases.'
      },
      {
        name: 'Plyometric Box Jumps',
        repsSets: '3 sets x 8 reps',
        focus: 'Rate of Force Development',
        description: 'Improves vertical jump and hip extension speed for header battles.'
      },
      {
        name: 'Nordic Hamstring Curls',
        repsSets: '3 sets x 6 reps',
        focus: 'Hamstring Injury Prevention',
        description: 'Deceleration training that drastically reduces the risk of running-related hamstring strains.'
      }
    ]
  },
  {
    id: 's3',
    name: 'Basketball Vertical & Quickness',
    tagline: 'Increase your vertical jump height and lateral reactivity for court domination.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    calories: 520,
    duration: '35 min',
    focusAreas: ['Vertical Jump', 'Lateral Agility', 'Upper Power'],
    exercises: [
      {
        name: 'Depth Jumps',
        repsSets: '4 sets x 6 reps',
        focus: 'Stretch-Shortening Cycle',
        description: 'Teaches immediate power transition upon landing, maximizing vertical leap.'
      },
      {
        name: 'Lateral Bounds (Heiden Jumps)',
        repsSets: '3 sets x 10 reps per side',
        focus: 'Lateral Force & Stability',
        description: 'Develops lateral quickness for defensive slide movements and driving to the hoop.'
      },
      {
        name: 'Dumbbell Push Press',
        repsSets: '4 sets x 8 reps',
        focus: 'Whole-Body Kinematic Chain',
        description: 'Coordinates ankle, knee, and hip power extension up through the shoulders.'
      },
      {
        name: 'Standing Calf Raises',
        repsSets: '3 sets x 15 reps',
        focus: 'Ankle Stability & Calves',
        description: 'Strengthens calf muscles and Achilles tendons for high-volume court jumping.'
      },
      {
        name: 'Medicine Ball Overhead Toss',
        repsSets: '3 sets x 10 reps',
        focus: 'Upper Body Explosiveness',
        description: 'Mimics explosive passing and rebound snatching movements under load.'
      }
    ]
  },
  {
    id: 's4',
    name: 'Tennis Rotational Power',
    tagline: 'Enhance lateral redirection, serving power, and rotational torso velocity.',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80',
    calories: 460,
    duration: '40 min',
    focusAreas: ['Rotational Power', 'Lateral Deceleration', 'Shoulder Stability'],
    exercises: [
      {
        name: 'Medicine Ball Rotational Slams',
        repsSets: '4 sets x 10 reps each side',
        focus: 'Oblique & Hip Rotation',
        description: 'Improves torso speed and mechanical transfer of weight essential for high-velocity forehands and backhands.'
      },
      {
        name: 'Side-to-Side Shuffle Sprints',
        repsSets: '5 sets x 30 seconds',
        focus: 'Court Agility & Footwork',
        description: 'Enhances rapid lateral acceleration and deceleration capability for sideline recovery.'
      },
      {
        name: 'Banded Rotator Cuff Extensions',
        repsSets: '3 sets x 15 reps each side',
        focus: 'Shoulder Injury Prevention',
        description: 'Builds resilience in the rotator cuff muscles, which absorb massive forces during serves.'
      },
      {
        name: 'Single-leg Romanian Deadlifts',
        repsSets: '3 sets x 10 reps per leg',
        focus: 'Unilateral Hip Stability',
        description: 'Develops baseline strength and balance in each leg separately to support sudden changes in direction.'
      },
      {
        name: 'Dumbbell Goblet Squats',
        repsSets: '4 sets x 12 reps',
        focus: 'Lower Body Strength',
        description: 'Increases quad and hip strength to maintain a low, responsive stance on court.'
      }
    ]
  },
  {
    id: 's5',
    name: 'Swimming Performance & Lat Power',
    tagline: 'Increase pull power, core stability, and shoulder mobility for faster splits.',
    image: 'https://images.unsplash.com/photo-1600965962361-9035dbfd1c50?auto=format&fit=crop&w=800&q=80',
    calories: 500,
    duration: '45 min',
    focusAreas: ['Pull Power', 'Shoulder Mobility', 'Core Stability'],
    exercises: [
      {
        name: 'Wide-Grip Pull-ups',
        repsSets: '4 sets x max reps',
        focus: 'Latissimus Dorsi Strength',
        description: 'Directly targets pulling power required for propulsion in freestyle, butterfly, and backstroke.'
      },
      {
        name: 'Dumbbell Y-T-W Raises',
        repsSets: '3 sets x 12 reps (each position)',
        focus: 'Rear Delts & Mid-Traps',
        description: 'Strengthens small stabilizer muscles in the upper back, improving shoulder mechanics and health.'
      },
      {
        name: 'Banded Lat Pulldowns',
        repsSets: '3 sets x 15 reps',
        focus: 'Stroke Endurance',
        description: 'Builds high-volume endurance in pulling mechanics with consistent resistance.'
      },
      {
        name: 'Flutter Kick Planks',
        repsSets: '3 sets x 45 seconds',
        focus: 'Swimming-Specific Core',
        description: 'Simulates body position alignment and kicking action in water while maintaining rigid core compression.'
      },
      {
        name: 'Dumbbell Squat to Press',
        repsSets: '3 sets x 10 reps',
        focus: 'Full-Body Kinematics',
        description: 'Coordinates lower body leg-drive with overhead arm reach, ideal for streamline dive-starts.'
      }
    ]
  },
  {
    id: 's6',
    name: 'Powerlifting Base Strength',
    tagline: 'Develop raw maximal strength and spinal bracing for heavy squats, bench, and deadlifts.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    calories: 600,
    duration: '50 min',
    focusAreas: ['Max Strength', 'Spinal Bracing', 'Joint Stability'],
    exercises: [
      {
        name: 'Barbell Back Squats',
        repsSets: '5 sets x 5 reps',
        focus: 'Quad & Glute Power',
        description: 'The foundation of lower body absolute force generation and bone density loading.'
      },
      {
        name: 'Barbell Bench Press',
        repsSets: '5 sets x 5 reps',
        focus: 'Chest & Tricep Force',
        description: 'Builds upper body pushing power and horizontal pressing efficiency.'
      },
      {
        name: 'Barbell Overhead Press',
        repsSets: '4 sets x 6 reps',
        focus: 'Shoulder & Core Support',
        description: 'Develops vertical push mechanics and strengthens shoulder girdle structure.'
      },
      {
        name: 'Farmer\'s Walks',
        repsSets: '4 rounds x 40 meters',
        focus: 'Core Bracing & Grip',
        description: 'Loaded carry that challenges total-body grip strength and neutral posture under heavy loads.'
      },
      {
        name: 'Snatch-Grip Deadlifts',
        repsSets: '3 sets x 8 reps',
        focus: 'Upper Back & Hamstrings',
        description: 'Extended range-of-motion pull that triggers upper back hypertrophy and hamstring loading.'
      }
    ]
  },
  {
    id: 's7',
    name: 'Volleyball Explosive Jump',
    tagline: 'Optimize vertical jump mechanics, rotational hitting power, and lateral court reaction.',
    image: 'https://images.unsplash.com/photo-1592656094267-764a450201c5?auto=format&fit=crop&w=800&q=80',
    calories: 470,
    duration: '35 min',
    focusAreas: ['Vertical Jump', 'Shoulder Power', 'Lateral Reaction'],
    exercises: [
      {
        name: 'Depth Drops to Vertical Jump',
        repsSets: '4 sets x 6 reps',
        focus: 'Eccentric Landing & Leap',
        description: 'Step off a box and immediately launch upward upon contact to build reactive jump power.'
      },
      {
        name: 'Banded Rotator Cuff External Rotations',
        repsSets: '3 sets x 15 reps',
        focus: 'Deceleration Shoulder Safety',
        description: 'Strengthens posterior shoulder musculature to control arm speed after high-velocity spiking.'
      },
      {
        name: 'Dumbbell Hang Snatch',
        repsSets: '4 sets x 8 reps per arm',
        focus: 'Explosive Hip Extension',
        description: 'Teaches triple extension of ankle, knee, and hip to generate upward speed.'
      },
      {
        name: 'Lateral Bounds (Heiden Jumps)',
        repsSets: '3 sets x 10 reps each side',
        focus: 'Sideline Lateral Agility',
        description: 'Develops powerful side-to-side force output for court coverage and defensive digs.'
      },
      {
        name: 'Medicine Ball Rotational Wall Throws',
        repsSets: '3 sets x 12 reps each side',
        focus: 'Torso Core Velocity',
        description: 'Improves rotational core speed translating directly to spiking momentum.'
      }
    ]
  },
  {
    id: 's8',
    name: 'Handball Power & Speed',
    tagline: 'Enhance throwing shoulder torque, core bracing under contact, and rapid deceleration.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    calories: 490,
    duration: '40 min',
    focusAreas: ['Throwing Torque', 'Rapid Deceleration', 'Shoulder Stability'],
    exercises: [
      {
        name: 'Single-Arm Med Ball Wall Passes',
        repsSets: '4 sets x 10 reps per arm',
        focus: 'Rotational Shoulder Power',
        description: 'Develops explosive chest and shoulder velocity for harder, faster shots.'
      },
      {
        name: 'Dumbbell Push Press',
        repsSets: '4 sets x 8 reps',
        focus: 'Vertical Kinetic Transfer',
        description: 'Builds full-body pressing force, translating leg power through the core to the arms.'
      },
      {
        name: 'Skater Jumps with Hold',
        repsSets: '3 sets x 10 reps per side',
        focus: 'Deceleration & Stability',
        description: 'Teaches lateral stability and joint control when landing from jumps during evasive steps.'
      },
      {
        name: 'Plank with Shoulder Taps',
        repsSets: '3 sets x 45 seconds',
        focus: 'Anti-Rotation Core Stability',
        description: 'Builds resistance to rotational forces, protecting the spine during defensive contact.'
      },
      {
        name: 'Heavy Kettlebell Farmer\'s Walks',
        repsSets: '3 rounds x 40 meters',
        focus: 'Grip & Shoulder Frame Strength',
        description: 'Builds forearm endurance for ball control and strengthens the shoulder frame.'
      }
    ]
  },
  {
    id: 's9',
    name: 'MMA (Mixed Martial Arts) Conditioning',
    tagline: 'Maximize anaerobic work capacity, explosive sprawl power, and combat rotational stamina.',
    image: 'https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=800&q=80',
    calories: 620,
    duration: '45 min',
    focusAreas: ['Anaerobic Stamina', 'Sprawl Power', 'Rotational Torque'],
    exercises: [
      {
        name: 'Explosive Sprawls with Jump',
        repsSets: '4 sets x 12 reps',
        focus: 'Hip Snap & Takedown Defense',
        description: 'Drop hips to floor quickly to block takedowns and spring up immediately into a jump.'
      },
      {
        name: 'Heavy Kettlebell Swings',
        repsSets: '4 sets x 20 reps',
        focus: 'Posterior Power & Hips',
        description: 'Hammers hip extension strength, which drives takedowns and striking power.'
      },
      {
        name: 'Medicine Ball Slams',
        repsSets: '4 sets x 15 reps',
        focus: 'Core & Upper Back Compression',
        description: 'Builds explosive core flexor power, highly functional for grappling and control.'
      },
      {
        name: 'Rotational Landmine Twists',
        repsSets: '3 sets x 12 reps each side',
        focus: 'Punching Rotational Velocity',
        description: 'Develops rotational core torque for powerful strikes and escapes.'
      },
      {
        name: 'Shadow Box with Light Dumbbells',
        repsSets: '3 rounds x 2 minutes',
        focus: 'Shoulder Endurance',
        description: 'Keeps hands fast and high, building stamina in the deltoids for late-round protection.'
      }
    ]
  },
  {
    id: 's10',
    name: 'Hockey Skating Power & Core',
    tagline: 'Improve single-leg slide-drive strength, hip mobility, and spinal bracing for puck control.',
    image: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?auto=format&fit=crop&w=800&q=80',
    calories: 540,
    duration: '45 min',
    focusAreas: ['Skate Drive Force', 'Hip Mobility', 'Spinal Bracing'],
    exercises: [
      {
        name: 'Lateral Skater Jumps with Band',
        repsSets: '4 sets x 12 reps per side',
        focus: 'Skate Stride Power',
        description: 'Develops lateral glute and hip power to maximize stride efficiency and speed on the ice.'
      },
      {
        name: 'Bulgarian Split Squats',
        repsSets: '3 sets x 10 reps per leg',
        focus: 'Unilateral Leg Stability',
        description: 'Balances single-leg strength and builds quad/glute stability for deep skating posture.'
      },
      {
        name: 'Dumbbell Renegade Rows',
        repsSets: '3 sets x 10 reps each side',
        focus: 'Stick Control & Back Strength',
        description: 'Improves rotational core bracing and upper back pull for stronger stick handling.'
      },
      {
        name: 'Medicine Ball Side Slams',
        repsSets: '4 sets x 12 reps each side',
        focus: 'Slap-Shot Rotational Velocity',
        description: 'Simulates the rotational hip and core snap needed for high-velocity slap shots.'
      },
      {
        name: 'Weighted Glute Bridges',
        repsSets: '3 sets x 15 reps',
        focus: 'Hip Extension Strength',
        description: 'Strengthens the glutes and lower back to support low posture skating durability.'
      }
    ]
  }
];

export const ExploreWorkoutsScreen: React.FC<ExploreWorkoutsScreenProps> = ({ onNavigate, initialTab = 'workouts' }) => {
  const [activeTab, setActiveTab] = useState<'workouts' | 'exercises'>(initialTab);

  const [profileName, setProfileName] = useState(() => {
    const saved = localStorage.getItem('fitforall_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name) return parsed.name;
      } catch (e) {}
    }
    return 'MANVENDRA';
  });

  useEffect(() => {
    setActiveTab(initialTab);
    const saved = localStorage.getItem('fitforall_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name) setProfileName(parsed.name);
      } catch (e) {}
    }
  }, [initialTab]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExerciseCategory, setSelectedExerciseCategory] = useState<string>('All');
  
  // Custom Exercises state with localStorage persistence
  const [customExercises, setCustomExercises] = useState<Exercise[]>(() => {
    const saved = localStorage.getItem('fitforall_custom_exercises');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('fitforall_custom_exercises', JSON.stringify(customExercises));
  }, [customExercises]);

  // Modal Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<'Strength' | 'Mobility' | 'Core'>('Strength');
  const [newFocus, setNewFocus] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newSets, setNewSets] = useState<SetInfo[]>([{ setNumber: 1, reps: '', weight: '', time: '' }]);

  const handleAddSetInput = () => {
    setNewSets([...newSets, { setNumber: newSets.length + 1, reps: '', weight: '', time: '' }]);
  };

  const handleRemoveSetInput = (index: number) => {
    const updated = newSets.filter((_, i) => i !== index).map((s, idx) => ({ ...s, setNumber: idx + 1 }));
    setNewSets(updated);
  };

  const handleSetChange = (index: number, field: keyof SetInfo, value: string) => {
    const updated = newSets.map((s, i) => i === index ? { ...s, [field]: value } : s);
    setNewSets(updated);
  };

  const handleSaveExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newExercise: Exercise = {
      name: newName.trim(),
      repsSets: `${newSets.length} sets`,
      focus: newFocus.trim() || 'General Practice',
      description: newDescription.trim() || 'Custom logged movement blueprint.',
      category: newCategory,
      sets: newSets.filter(s => s.reps !== '' || s.weight !== '' || s.time !== '')
    };

    setCustomExercises([...customExercises, newExercise]);

    // Reset Form
    setNewName('');
    setNewCategory('Strength');
    setNewFocus('');
    setNewDescription('');
    setNewSets([{ setNumber: 1, reps: '', weight: '', time: '' }]);
    setShowAddModal(false);
  };

  const handleDeleteExercise = (name: string) => {
    setCustomExercises(customExercises.filter(ex => ex.name !== name));
  };

  // Extract all predefined exercises from sampleWorkouts & sportsRoutines
  const getPredefinedExercises = (): Exercise[] => {
    const list: Exercise[] = [];
    const seen = new Set<string>();

    const processExercise = (ex: Exercise, cat: string) => {
      const cleanName = ex.name.trim();
      if (!seen.has(cleanName.toLowerCase())) {
        seen.add(cleanName.toLowerCase());
        list.push({
          ...ex,
          category: cat
        });
      }
    };

    // Helper to map category/muscle group to exercise category
    const mapCategory = (workoutCat: string, workoutTitle: string): string => {
      const title = workoutTitle.toLowerCase();
      const cat = workoutCat.toLowerCase();
      if (title.includes('mobility') || title.includes('stretching') || title.includes('yoga') || cat.includes('mobility')) {
        return 'Mobility';
      }
      if (title.includes('core') || title.includes('ab') || cat.includes('core')) {
        return 'Core';
      }
      if (title.includes('hiit') || title.includes('cardio') || title.includes('plyo') || cat.includes('cardio')) {
        return 'HIIT';
      }
      return 'Strength'; // Default fallback
    };

    sampleWorkouts.forEach(w => {
      const cat = mapCategory(w.category, w.title);
      w.exercises?.forEach(ex => processExercise(ex, cat));
    });

    sportsRoutines.forEach(w => {
      const cat = mapCategory(w.focusAreas.join(' '), w.name);
      w.exercises?.forEach(ex => processExercise(ex, cat));
    });

    return list;
  };

  const predefinedExercises = useMemo(() => getPredefinedExercises(), []);
  const allExercises = useMemo(() => [...customExercises, ...predefinedExercises], [customExercises, predefinedExercises]);

  const filteredExercises = useMemo(() => {
    return allExercises.filter(ex => {
      const query = searchQuery.toLowerCase();
      if (query && 
          !ex.name.toLowerCase().includes(query) && 
          !ex.focus.toLowerCase().includes(query) && 
          !ex.description.toLowerCase().includes(query)) {
        return false;
      }
      if (selectedExerciseCategory !== 'All' && ex.category !== selectedExerciseCategory) {
        return false;
      }
      return true;
    });
  }, [allExercises, searchQuery, selectedExerciseCategory]);
  const [selectedCategory, setSelectedCategory] = useState('All Programs');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>(['Intermediate']);
  const [selectedDuration, setSelectedDuration] = useState('15-30 min');
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const [selectedSportDetail, setSelectedSportDetail] = useState<SportItem | null>(null);

  const handleSelectWorkout = (workout: WorkoutItem) => {
    const sportItem: SportItem = {
      id: workout.id,
      name: workout.title,
      tagline: `A targeted ${workout.difficulty} program designed for ${workout.category} using ${workout.equipment}.`,
      image: workout.image,
      calories: workout.calories,
      duration: workout.duration,
      focusAreas: [workout.difficulty, workout.category, workout.equipment],
      exercises: workout.exercises || []
    };
    setSelectedSportDetail(sportItem);
  };

  const toggleDifficulty = (diff: string) => {
    if (selectedDifficulty.includes(diff)) {
      setSelectedDifficulty(selectedDifficulty.filter(d => d !== diff));
    } else {
      setSelectedDifficulty([...selectedDifficulty, diff]);
    }
  };

  const toggleEquipment = (eq: string) => {
    if (selectedEquipment.includes(eq)) {
      setSelectedEquipment(selectedEquipment.filter(e => e !== eq));
    } else {
      setSelectedEquipment([...selectedEquipment, eq]);
    }
  };

  const handleResetFilters = () => {
    setSelectedCategory('All Programs');
    setSelectedDifficulty(['Intermediate']);
    setSelectedDuration('15-30 min');
    setSelectedEquipment([]);
    setSearchQuery('');
  };

  const categories = ['All Programs', 'HIIT', 'Strength', 'Mobility', 'Core', 'Upper Body', 'Lower Body', 'Sports Conditioning'];
  const durationOptions = ['< 15 min', '15-30 min', '30-45 min', '45+ min'];

  const filteredWorkouts = sampleWorkouts.filter((workout) => {
    if (searchQuery && !workout.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedCategory !== 'All Programs' && workout.category !== selectedCategory) {
      return false;
    }
    if (selectedDifficulty.length > 0 && !selectedDifficulty.includes(workout.difficulty)) {
      return false;
    }
    if (selectedDuration && workout.durationCategory !== selectedDuration) {
      return false;
    }
    if (selectedEquipment.length > 0 && !selectedEquipment.includes(workout.equipment)) {
      return false;
    }
    return true;
  });

  const filteredSports = sportsRoutines.filter((sport) => {
    if (
      searchQuery &&
      !sport.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !sport.tagline.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div id="explore-workouts-screen" className="min-h-screen bg-[#020617] text-slate-100 flex font-sans select-none">
      {/* Left Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-800 bg-slate-900 p-6 justify-between shrink-0 fixed top-0 bottom-0 left-0 z-20">
        <div className="space-y-8">
          {/* Logo */}
          <div
            onClick={() => onNavigate('FitForAll | Home', 'push_back')}
            className="text-2xl font-bold tracking-tight text-teal-400 cursor-pointer"
          >
            FitForAll
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {/* Workouts (Active) */}
            <a
              href="#workouts"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-sm transition-all shadow-[0_0_15px_rgba(45,212,191,0.2)] cursor-pointer"
            >
              <Dumbbell className="w-5 h-5" />
              <span>Workouts</span>
            </a>

            {/* Exercises */}
            <a
              href="#exercises"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <ListOrdered className="w-5 h-5" />
              <span>Exercises</span>
            </a>

            {/* Nutrition */}
            <a
              href="#nutrition"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Nutrition', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <Apple className="w-5 h-5" />
              <span>Nutrition</span>
            </a>

            {/* Progress (Navigates to Dashboard per spec with none transition) */}
            <a
              href="#progress"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Dashboard', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <TrendingUp className="w-5 h-5" />
              <span>Progress</span>
            </a>

            {/* Learn */}
            <a
              href="#learn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Learn', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              <span>Learn</span>
            </a>

            {/* Community */}
            <a
              href="#community"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Community', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <Users className="w-5 h-5" />
              <span>Community</span>
            </a>
          </nav>
        </div>

        {/* Bottom Profile info */}
        <div 
          onClick={() => onNavigate('FitForAll | Profile', 'none')}
          className="pt-4 border-t border-slate-800 flex items-center gap-3 cursor-pointer hover:bg-slate-800/50 p-2.5 rounded-xl border border-transparent hover:border-slate-800 transition-all"
        >
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
            alt={`${profileName} avatar`}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-slate-700"
          />
          <div>
            <h4 className="text-sm font-bold text-slate-100 leading-tight truncate max-w-[120px]">{profileName}</h4>
            <p className="text-xs text-slate-400">Pro Member</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0 pb-24 lg:pb-12">
        {/* Top Header Bar */}
        <header className="w-full bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-10">
          {/* Mobile Logo with required class and handler */}
          <div
            onClick={() => onNavigate('FitForAll | Home', 'push_back')}
            className="lg:hidden text-xl font-bold text-teal-400 cursor-pointer shrink-0"
          >
            FitForAll
          </div>

          {/* Search Input Bar */}
          <div className="flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search routines..."
              className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
            />
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('FitForAll | Dashboard', 'push')}
              className="bg-slate-800 py-2 px-4 rounded-lg text-xs font-semibold border border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white cursor-pointer transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => onNavigate('FitForAll | Personalization Quiz', 'slide_up')}
              className="bg-teal-500 text-slate-950 font-bold text-sm px-5 py-2 rounded-lg hover:bg-teal-400 active:scale-95 transition-all shadow-[0_0_15px_rgba(45,212,191,0.25)] cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          {activeTab === 'workouts' ? (
            <>
          {/* Page Titles */}
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Explore Workouts
            </h1>
            <p className="text-slate-400 text-sm sm:text-base">
              Find your perfect routine. Filter by difficulty, equipment, or target muscle group.
            </p>
          </div>

          {/* Category Pills Row */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${isActive
                      ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-900/20'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Main Grid: Filters + Workout Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Filters Column */}
            <div className="lg:col-span-3 bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-100">Filters</h3>
                <button
                  onClick={handleResetFilters}
                  className="text-xs font-semibold text-slate-400 hover:text-teal-400 cursor-pointer transition-colors"
                >
                  Reset
                </button>
              </div>

              {selectedCategory === 'Sports Conditioning' && (
                <div className="bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs rounded-xl p-3.5 leading-relaxed">
                  Note: Filters apply to standard programs. Sports routines are pre-configured athletic conditioning plans.
                </div>
              )}

              {/* Difficulty Section */}
              <div className="space-y-3 pt-2">
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block">
                  DIFFICULTY
                </span>
                <div className="space-y-2.5">
                  {['Beginner', 'Intermediate', 'Advanced'].map((diff) => {
                    const isChecked = selectedDifficulty.includes(diff);
                    return (
                      <label
                        key={diff}
                        onClick={() => toggleDifficulty(diff)}
                        className="flex items-center gap-3 text-sm font-medium text-slate-300 hover:text-white cursor-pointer select-none"
                      >
                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${isChecked ? 'bg-teal-400 border-teal-400 text-slate-950' : 'border-slate-700 bg-slate-800'
                          }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{diff}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Duration Section */}
              <div className="space-y-3 pt-2">
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block">
                  DURATION
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {durationOptions.map((dur) => {
                    const isActive = selectedDuration === dur;
                    return (
                      <button
                        key={dur}
                        onClick={() => setSelectedDuration(dur)}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all text-center cursor-pointer ${isActive
                            ? 'bg-teal-500/20 border-teal-500 text-teal-300 font-bold'
                            : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700/80 hover:text-white'
                          }`}
                      >
                        {dur}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Equipment Section */}
              <div className="space-y-3 pt-2">
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block">
                  EQUIPMENT
                </span>
                <div className="space-y-2.5">
                  {['None (Bodyweight)', 'Dumbbells', 'Kettlebells', 'Resistance Bands'].map((eq) => {
                    const isChecked = selectedEquipment.includes(eq);
                    return (
                      <label
                        key={eq}
                        onClick={() => toggleEquipment(eq)}
                        className="flex items-center gap-3 text-sm font-medium text-slate-300 hover:text-white cursor-pointer select-none"
                      >
                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${isChecked ? 'bg-teal-400 border-teal-400 text-slate-950' : 'border-slate-700 bg-slate-800'
                          }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{eq}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Workout Cards Grid */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedCategory === 'Sports Conditioning' ? (
                filteredSports.length > 0 ? (
                  filteredSports.map((sport) => (
                    <div
                      key={sport.id}
                      onClick={() => setSelectedSportDetail(sport)}
                      className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-lg hover:border-teal-500/40 hover:shadow-[0_0_20px_rgba(45,212,191,0.15)] transition-all cursor-pointer group flex flex-col"
                    >
                      {/* Image Container with Badges */}
                      <div className="relative h-48 w-full overflow-hidden bg-slate-800">
                        <img
                          src={sport.image}
                          alt={sport.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                          <div className="bg-teal-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                            Athlete Program
                          </div>

                          <div className="bg-slate-950/80 text-slate-200 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-xs border border-slate-700">
                            <Clock className="w-3 h-3" />
                            <span>{sport.duration}</span>
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <h3 className="text-base font-bold text-slate-100 leading-snug group-hover:text-teal-400 transition-colors">
                            {sport.name}
                          </h3>
                          <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                            {sport.tagline}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {sport.focusAreas.map((area) => (
                              <span key={area} className="text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700/80 px-2 py-0.5 rounded-md">
                                {area}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Footer / Calories */}
                        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold">
                            <Flame className="w-3.5 h-3.5 text-teal-400" />
                            <span>{sport.calories} kcal</span>
                          </div>
                          <span className="text-teal-400 text-xs font-bold flex items-center gap-1">
                            <span>View Details</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-16 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-500">
                      <Search className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-300">No sports routines match your search</h3>
                      <p className="text-slate-500 text-sm max-w-sm mt-1">Try typing a different sport name or keyword.</p>
                    </div>
                  </div>
                )
              ) : filteredWorkouts.length > 0 ? (
                filteredWorkouts.map((workout) => (
                  <div
                    key={workout.id}
                    onClick={() => handleSelectWorkout(workout)}
                    className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-lg hover:border-teal-500/40 hover:shadow-[0_0_20px_rgba(45,212,191,0.15)] transition-all cursor-pointer group flex flex-col"
                  >
                    {/* Image Container with Badges */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-800">
                      <img
                        src={workout.image}
                        alt={workout.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                        {workout.isRecommended ? (
                          <div className="bg-indigo-600/90 text-indigo-100 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-xs border border-indigo-400/30">
                            <Sparkles className="w-3 h-3" />
                            <span>Recommended</span>
                          </div>
                        ) : <div />}

                        <div className="bg-slate-950/80 text-slate-200 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-xs ml-auto border border-slate-700">
                          <Clock className="w-3 h-3" />
                          <span>{workout.duration}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        {/* Difficulty & Category Pills */}
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${workout.difficulty === 'Intermediate'
                              ? 'bg-teal-500/20 text-teal-300 border-teal-500/30'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                            }`}>
                            {workout.difficulty}
                          </span>
                          <span className="text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700/80 px-2.5 py-0.5 rounded-md">
                            {workout.category}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-base font-bold text-slate-100 leading-snug group-hover:text-teal-400 transition-colors">
                          {workout.title}
                        </h3>
                      </div>

                      {/* Footer / Calories */}
                      <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold">
                          <Flame className="w-3.5 h-3.5 text-teal-400" />
                          <span>{workout.calories} kcal</span>
                        </div>
                        <span className="text-teal-400 text-xs font-bold flex items-center gap-1">
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-16 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-500">
                    <Search className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-300">No routines match your filters</h3>
                    <p className="text-slate-500 text-sm max-w-sm mt-1">Try relaxing your search terms or resetting difficulty and duration filters.</p>
                  </div>
                  <button
                    onClick={handleResetFilters}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
          </>
          ) : (
            <>
              {/* Page Title & Button Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
                    Explore Exercises
                  </h1>
                  <p className="text-slate-400 text-sm sm:text-base font-normal">
                    Browse all exercises and log your custom set-wise configurations.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="bg-teal-500 text-slate-950 font-bold text-sm px-5 py-3 rounded-xl hover:bg-teal-400 active:scale-95 transition-all shadow-[0_0_15px_rgba(45,212,191,0.25)] flex items-center justify-center gap-2 cursor-pointer self-start sm:self-center shrink-0"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Add Custom Exercise</span>
                </button>
              </div>

              {/* Category Pills Row for Exercises */}
              <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
                {['All', 'Strength', 'Mobility', 'Core', 'HIIT'].map((cat) => {
                  const isActive = selectedExerciseCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedExerciseCategory(cat)}
                      className={`px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-900/20' 
                          : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Exercises Grid */}
              {filteredExercises.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredExercises.map((ex) => {
                    const isCustom = customExercises.some(ce => ce.name === ex.name);
                    const categoryColors: Record<string, string> = {
                      Strength: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
                      Mobility: 'bg-sky-500/10 border-sky-500/30 text-sky-400',
                      Core: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
                      HIIT: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
                    };
                    const colorClass = categoryColors[ex.category || ''] || 'bg-slate-800 border-slate-700 text-slate-300';

                    return (
                      <div 
                        key={ex.name}
                        className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-lg hover:border-teal-500/40 hover:shadow-[0_0_20px_rgba(45,212,191,0.15)] transition-all flex flex-col justify-between space-y-4 group relative"
                      >
                        {isCustom && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteExercise(ex.name);
                            }}
                            className="absolute top-4 right-4 text-slate-500 hover:text-rose-450 transition-colors p-1 cursor-pointer"
                            title="Delete Custom Exercise"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}

                        <div className="space-y-3">
                          {/* Badges */}
                          <div className="flex flex-wrap items-center gap-2 pr-6">
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border uppercase ${colorClass}`}>
                              {ex.category || 'General'}
                            </span>
                            {isCustom && (
                              <span className="text-[10px] font-bold bg-amber-500/10 border border-amber-500/30 text-amber-400 px-2.5 py-0.5 rounded-full uppercase">
                                Custom
                              </span>
                            )}
                          </div>

                          {/* Exercise Title */}
                          <h3 className="text-base font-extrabold text-slate-100 group-hover:text-teal-400 transition-colors mt-2">
                            {ex.name}
                          </h3>

                          {/* Focus Area */}
                          <div className="text-[10px] text-teal-400 font-extrabold uppercase tracking-wider">
                            Focus: {ex.focus}
                          </div>

                          {/* Description */}
                          <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                            {ex.description}
                          </p>
                        </div>

                        {/* Set-Wise Routine or repsSets */}
                        <div className="pt-4 border-t border-slate-800 space-y-2">
                          {ex.sets && ex.sets.length > 0 ? (
                            <div className="space-y-1.5">
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Set-Wise Routine</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                {ex.sets.map((set) => (
                                  <div 
                                    key={set.setNumber} 
                                    className="text-xs bg-slate-950/60 border border-slate-800/80 px-2.5 py-1.5 rounded-lg flex justify-between items-center text-slate-300 font-medium"
                                  >
                                    <span className="text-slate-500 font-bold">Set {set.setNumber}</span>
                                    <span>
                                      {set.reps !== undefined && set.reps !== '' && `${set.reps} reps`}
                                      {set.weight !== undefined && set.weight !== '' && ` @ ${set.weight} lbs`}
                                      {set.time !== undefined && set.time !== '' && ` (${set.time}s)`}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Reps & Sets:</span>
                              <span className="text-xs font-semibold bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 px-2.5 py-0.5 rounded-full">
                                {ex.repsSets}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-500">
                    <Search className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-300">No exercises match your filters</h3>
                    <p className="text-slate-500 text-sm max-w-sm mt-1">Try changing the category or searching for a different keyword.</p>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Fixed Mobile Bottom Navigation Bar with exact spec hooks */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-3 flex items-center justify-around z-30 lg:hidden shadow-2xl">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Dashboard', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <HomeIcon className="w-5 h-5" />
          <span>Home</span>
        </a>

        <a
          href="#workouts"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('workouts');
          }}
          className={`flex flex-col items-center gap-1 text-xs font-medium cursor-pointer ${
            activeTab === 'workouts' ? 'text-teal-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Dumbbell className="w-5 h-5" />
          <span>Workouts</span>
        </a>

        <a
          href="#exercises"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('exercises');
          }}
          className={`flex flex-col items-center gap-1 text-xs font-medium cursor-pointer ${
            activeTab === 'exercises' ? 'text-teal-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ListOrdered className="w-5 h-5" />
          <span>Exercises</span>
        </a>

        <a
          href="#progress"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Dashboard', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <TrendingUp className="w-5 h-5" />
          <span>Progress</span>
        </a>
      </nav>

      {/* Glassmorphic Sports Exercises Detail Modal */}
      {selectedSportDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop with blur */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
            onClick={() => setSelectedSportDetail(null)}
          />

          {/* Modal Content */}
          <div className="relative w-full max-w-2xl bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-lg flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="relative h-44 w-full bg-slate-950 overflow-hidden shrink-0">
              <img
                src={selectedSportDetail.image}
                alt={selectedSportDetail.name}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedSportDetail(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Text inside Header */}
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[10px] font-extrabold tracking-wider bg-teal-500/20 border border-teal-500/30 text-teal-300 px-2.5 py-0.5 rounded-full uppercase">
                  Athletic Conditioning
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-1">
                  {selectedSportDetail.name}
                </h2>
              </div>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
              {/* Info stats bar */}
              <div className="grid grid-cols-3 gap-4 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                <div className="text-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Duration</span>
                  <span className="text-sm font-bold text-slate-200">{selectedSportDetail.duration}</span>
                </div>
                <div className="text-center border-x border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Est. Burn</span>
                  <span className="text-sm font-bold text-teal-400">{selectedSportDetail.calories} kcal</span>
                </div>
                <div className="text-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Focus</span>
                  <span className="text-sm font-bold text-indigo-400">{selectedSportDetail.exercises.length} Exercises</span>
                </div>
              </div>

              {/* Tagline */}
              <p className="text-slate-300 text-sm leading-relaxed italic border-l-2 border-teal-500 pl-3">
                "{selectedSportDetail.tagline}"
              </p>

              {/* Exercises List */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-slate-100 tracking-tight flex items-center gap-2">
                  <Award className="w-5 h-5 text-teal-400" />
                  <span>Targeted Exercise Routine</span>
                </h3>

                <div className="space-y-3">
                  {selectedSportDetail.exercises.map((ex, index) => (
                    <div
                      key={ex.name}
                      className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-4 space-y-2 hover:border-slate-800 transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center text-xs font-bold shrink-0">
                            {index + 1}
                          </span>
                          <h4 className="text-sm font-bold text-slate-100">{ex.name}</h4>
                        </div>
                        <span className="text-xs font-semibold bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 px-2.5 py-0.5 rounded-full self-start sm:self-center">
                          {ex.repsSets}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed pl-7">
                        {ex.description}
                      </p>

                      <div className="text-[10px] text-teal-400 pl-7 font-bold uppercase tracking-wider">
                        Focus: {ex.focus}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex justify-end gap-3 shrink-0">
              <button
                onClick={() => setSelectedSportDetail(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-800 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedSportDetail(null);
                  onNavigate('FitForAll | Dashboard', 'none');
                }}
                className="px-6 py-2.5 rounded-xl bg-teal-500 text-slate-950 text-xs font-extrabold hover:bg-teal-400 active:scale-95 shadow-[0_0_15px_rgba(45,212,191,0.25)] transition-all cursor-pointer"
              >
                Start Custom Routine
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Glassmorphic Add Custom Exercise Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop with blur */}
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
            onClick={() => setShowAddModal(false)}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-xl bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-lg flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-950/50">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-teal-400" />
                <h2 className="text-xl font-bold text-slate-100">Add Custom Exercise</h2>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-9 h-9 rounded-full bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveExercise} className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar">
              {/* Exercise Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Exercise Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Incline Dumbbell Hammer Press"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-400 transition-colors"
                />
              </div>

              {/* Category & Focus Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-400 transition-colors"
                  >
                    <option value="Strength">Strength</option>
                    <option value="Mobility">Mobility</option>
                    <option value="Core">Core</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Focus Area</label>
                  <input 
                    type="text"
                    placeholder="e.g. Chest & Shoulders"
                    value={newFocus}
                    onChange={(e) => setNewFocus(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-400 transition-colors"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Description</label>
                <textarea 
                  rows={2}
                  placeholder="Explain how to perform this exercise, form tips, and key coaching cues."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-400 transition-colors resize-none"
                />
              </div>

              {/* Set-wise Configuration */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Set-Wise Routine</span>
                  <button
                    type="button"
                    onClick={handleAddSetInput}
                    className="flex items-center gap-1.5 text-xs text-teal-400 hover:text-teal-300 font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Set</span>
                  </button>
                </div>

                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
                  {newSets.map((set, idx) => (
                    <div 
                      key={idx}
                      className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 text-slate-400 flex items-center justify-center text-2xs font-extrabold">
                          {idx + 1}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 flex-1">
                        <div>
                          <input 
                            type="number"
                            min="0"
                            placeholder="Reps"
                            value={set.reps}
                            onChange={(e) => handleSetChange(idx, 'reps', e.target.value)}
                            className="w-full text-center px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-400"
                            title="Reps"
                          />
                        </div>
                        <div>
                          <input 
                            type="number"
                            min="0"
                            placeholder="Weight (lbs)"
                            value={set.weight}
                            onChange={(e) => handleSetChange(idx, 'weight', e.target.value)}
                            className="w-full text-center px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-400"
                            title="Weight (lbs)"
                          />
                        </div>
                        <div>
                          <input 
                            type="number"
                            min="0"
                            placeholder="Secs"
                            value={set.time}
                            onChange={(e) => handleSetChange(idx, 'time', e.target.value)}
                            className="w-full text-center px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-400"
                            title="Duration (seconds)"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={newSets.length <= 1}
                        onClick={() => handleRemoveSetInput(idx)}
                        className="text-slate-600 hover:text-rose-450 disabled:opacity-30 disabled:hover:text-slate-600 transition-colors p-1 cursor-pointer"
                        title="Delete Set"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-800 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-teal-500 text-slate-950 text-xs font-extrabold hover:bg-teal-400 active:scale-95 shadow-[0_0_15px_rgba(45,212,191,0.25)] transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Exercise</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
