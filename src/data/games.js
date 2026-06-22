export const games = [
  {
    id: 'lol',
    name: '英雄联盟',
    shortName: 'LOL',
    icon: '⚔️',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=340&fit=crop',
    category: 'MOBA',
    popular: true,
    description: '全球最受欢迎的MOBA游戏，拥有丰富的英雄和皮肤系统。'
  },
  {
    id: 'valorant',
    name: '无畏契约',
    shortName: 'VALORANT',
    icon: '🔫',
    cover: 'https://images.unsplash.com/photo-1552820728-8b83bb6b2b26?w=600&h=340&fit=crop',
    category: 'FPS',
    popular: true,
    description: '拳头游戏出品的5v5战术射击游戏，精准的枪法与独特的特工技能结合。'
  },
  {
    id: 'csgo',
    name: 'CS:GO',
    shortName: 'CS:GO',
    icon: '💣',
    cover: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&h=340&fit=crop',
    category: 'FPS',
    popular: true,
    description: '经典的竞技射击游戏，全球拥有庞大的玩家群体。'
  },
  {
    id: 'dota2',
    name: 'Dota 2',
    shortName: 'DOTA2',
    icon: '🗡️',
    cover: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=340&fit=crop',
    category: 'MOBA',
    popular: true,
    description: 'Valve出品的深度MOBA游戏，拥有最复杂的游戏机制。'
  },
  {
    id: 'pubg',
    name: '绝地求生',
    shortName: 'PUBG',
    icon: '🎯',
    cover: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=600&h=340&fit=crop',
    category: 'FPS',
    popular: true,
    description: '大逃杀类游戏的开创者，体验百人同场竞技的刺激。'
  },
  {
    id: 'apex',
    name: 'Apex英雄',
    shortName: 'APEX',
    icon: '🦾',
    cover: 'https://images.unsplash.com/photo-1552820728-8b83bb6b2b26?w=600&h=340&fit=crop',
    category: 'FPS',
    popular: false,
    description: 'Respawn出品的英雄大逃杀游戏，快节奏的团队竞技。'
  },
  {
    id: 'overwatch',
    name: '守望先锋',
    shortName: 'OW',
    icon: '🛡️',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=340&fit=crop',
    category: 'FPS',
    popular: false,
    description: '暴雪娱乐出品的团队射击游戏，英雄各具特色。'
  },
  {
    id: 'genshin',
    name: '原神',
    shortName: '原神',
    icon: '✨',
    cover: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=340&fit=crop',
    category: 'RPG',
    popular: true,
    description: '米哈游出品的开放世界RPG，拥有精美的画面和丰富的角色。'
  },
]

export const ranks = ['青铜', '白银', '黄金', '铂金', '钻石', '大师', '宗师', '王者']
export const rankColors = {
  '青铜': 'from-amber-700 to-amber-600',
  '白银': 'from-gray-400 to-gray-300',
  '黄金': 'from-yellow-600 to-yellow-500',
  '铂金': 'from-cyan-600 to-cyan-500',
  '钻石': 'from-blue-500 to-blue-400',
  '大师': 'from-purple-600 to-purple-500',
  '宗师': 'from-red-600 to-red-500',
  '王者': 'from-orange-500 to-yellow-400',
}
