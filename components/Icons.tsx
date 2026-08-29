"use client"
import React, { useState, useMemo } from 'react';
import * as Icons from '@icons-pack/react-simple-icons';

// 1回あたりに追加表示するアイコン数
const ITEMS_PER_PAGE = 100;

export default function IconGallery() {
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  // 1. 全てのアイコンコンポーネントをエントリー（名前とコンポーネントのペア）として取得
  const allIcons = useMemo(() => {
  return Object.entries(Icons).filter(([name, component]) => {
    // ① 名前が 'Si' から始まる
    // ② コンポーネントの実体が『関数』または『オブジェクト（React.forwardRef等）』である
    return (
      name.startsWith('Si') &&
      (typeof component === 'function' || typeof component === 'object')
    );
  });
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
      <h1 style={{ fontSize: '24px', marginBottom: '16px' }}>
        Simple Icons 一覧 ({filteredIcons.length}個)
      </h1>

      {/* 検索入力欄 */}
      <input
        type="text"
        placeholder="ブランド名で検索 (例: GitHub, React)..."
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
              }}
            >
              {/* 各アイコンのデフォルト公式カラーを使用する場合は color="default" */}
              <Component size={40} color="default" />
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
              backgroundColor: '#0070f3',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            もっと読み込む
          </button>
        </div>
      )}
    </div>
  );
}