"use client"
import React, { useState, useMemo } from 'react';
import * as SimpleIcons from '@icons-pack/react-simple-icons';
import * as LucideIcons from 'lucide-react'; // 1. Lucideをインポート

// 1回あたりに追加表示するアイコン数
const ITEMS_PER_PAGE = 100;

export default function IconGallery({onSelect}: {onSelect: (name: string) => void}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  // 1. 全てのアイコンコンポーネントをエントリー（名前とコンポーネントのペア）として取得
  const allIcons = useMemo(() => {
    // ① Simple Icons の抽出
    const simpleIconsArray = Object.entries(SimpleIcons).filter(([name, component]) => {
      return (
        name.startsWith('Si') &&
        (typeof component === 'function' || typeof component === 'object')
      );
    });

    // ② Lucide Icons の抽出
    const lucideIconsArray = Object.entries(LucideIcons).filter(([name, component]) => {
      // Lucideに紛れ込むヘルパー関数や型定義(icons等)を除外するため、頭文字が大文字のものだけに絞る
      // また、SimpleIconsと被らないように識別条件をセット
      return (
        /^[A-Z]/.test(name) &&
        name !== 'icons' && 
        (typeof component === 'function' || typeof component === 'object')
      );
    });

    // ③ 2つの配列を結合して1つのリストにする
    return [...simpleIconsArray, ...lucideIconsArray];
  }, []);

  // 2. 検索キーワードでフィルタリング
  const filteredIcons = useMemo(() => {
    // 検索語が変更されたら、表示数をリセットする
    setVisibleCount(ITEMS_PER_PAGE);
    
    return allIcons.filter(([name]) =>
      name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allIcons, searchTerm]);

  // 3. 現在のページ数（表示件数）分だけ切り出す
  const displayedIcons = useMemo(() => {
    return filteredIcons.slice(0, visibleCount);
  }, [filteredIcons, visibleCount]);

  // もっと読み込む処理
  const loadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>

      {/* 検索入力欄 */}
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '12px',
          fontSize: '16px',
          marginBottom: '24px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          boxSizing: 'border-box',
        }}
      />

      {/* アイコンのグリッド配置 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
          gap: '8px',
        }}
      >
        {displayedIcons.map(([name, IconComponent]) => {
          // 型定義を安全に扱うためのキャスト
          const Component = IconComponent as React.ComponentType<{
            size?: number | string;
            color?: string;
          }>;

          return (
            <div
              key={name}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
                border: '1px solid #eaeaea',
                borderRadius: '8px',
                backgroundColor: '#fff',
                width: '80px',
                textAlign: 'center',
                cursor: 'pointer', // クリックできることが伝わるように追加
              }}
              onClick={() => onSelect(name)}
            >
              {/* LucideとSimpleIconsの両方に綺麗に対応させるため color="black" を維持 */}
              <Component size={40} color="black" />
              {/* 必要に応じて下にアイコン名を表示させたい場合はここに追加できます */}
            </div>
          );
        })}
      </div>

      {/* もっと読み込むボタン */}
      {visibleCount < filteredIcons.length && (
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <button
            onClick={loadMore}
            style={{
              padding: '10px 24px',
              fontSize: '16px',
              backgroundColor: 'black',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            More...
          </button>
        </div>
      )}
    </div>
  );
}
