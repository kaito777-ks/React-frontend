import React, { useState } from 'react';

// 100gあたりのタンパク質量データ
const FOOD_DATA = [
    { name: '鶏むね肉', proteinPer100g: 21.3 },
    { name: '鶏もも肉', proteinPer100g: 19.0 },
    { name: 'パン', proteinPer100g: 8.9 },
    { name: 'ヨーグルト', proteinPer100g: 3.6 },
    { name: '豆腐', proteinPer100g: 7.0 },
];

function ProteinCalculator({ setPage }) {
    const [selectedFood, setSelectedFood] = useState(FOOD_DATA[0].name);
    const [weight, setWeight] = useState('');
    const [calculatedProtein, setCalculatedProtein] = useState('');

    // 計算処理
    const handleCalculate = () => {
        const food = FOOD_DATA.find((item) => item.name === selectedFood);
        const weightNum = parseFloat(weight);

        if (food && !isNaN(weightNum) && weightNum > 0) {
            const result = (food.proteinPer100g * weightNum) / 100;
            setCalculatedProtein(result.toFixed(1));
        } else {
            setCalculatedProtein('0.0');
        }
    };

    return (
        <div className="card-container">
            <h1 className="main-title">タンパク質量計算</h1>

            <div className="main-content">
                {/* 食材選択 */}
                <div className="form-group">
                    <label>食材</label>
                    <select
                        value={selectedFood}
                        onChange={(e) => setSelectedFood(e.target.value)}
                    >
                        {FOOD_DATA.map((food) => (
                            <option key={food.name} value={food.name}>
                                {food.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* 量（g）入力：横幅いっぱいに拡大修正 */}
                <div className="form-group">
                    <label>量</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            placeholder="100"
                            min="0"
                            style={{ width: '100%' }}
                        />
                        <span style={{ fontWeight: 'bold', fontSize: '18px', whiteSpace: 'nowrap' }}>g</span>
                    </div>
                </div>

                {/* 計算ボタン */}
                <div className="button-group horizontal" style={{ margin: '20px 0' }}>
                    <button className="btn" onClick={handleCalculate}>
                        タンパク質量を計算する
                    </button>
                </div>

                {/* タンパク質量結果表示 */}
                <div className="form-group">
                    <label>タンパク質</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input
                            type="text"
                            value={calculatedProtein}
                            readOnly
                            placeholder="0.0"
                            style={{ backgroundColor: '#f9f9f9', fontWeight: 'bold', width: '100%' }}
                        />
                        <span style={{ fontWeight: 'bold', fontSize: '18px', whiteSpace: 'nowrap' }}>g</span>
                    </div>
                </div>
            </div>

            {/* フッター導線ボタン */}
            <div className="navigation-footer">
                <button className="btn btn-small" onClick={() => setPage('top')}>
                    トップページ
                </button>
            </div>
        </div>
    );
}

export default ProteinCalculator;