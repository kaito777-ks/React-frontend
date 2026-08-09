import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// タンパク質計算コンポーネントをインポート
import ProteinCalculator from './ProteinCalculator';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://springboot-8pve.onrender.com';

// ==========================================
// 1. ログイン画面
// ==========================================
function Login({ setPage }) {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, password }),
            });

            const data = await response.json();

            if (data.message === 'ログイン成功') {
                alert(data.message);
                setPage('top');
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error('通信エラー:', error);
            alert('サーバーと通信できませんでした');
        }
    };

    return (
        <div className="card-container login-card">
            <h1 className="main-title">献立管理ノート</h1>
            <form className="login-form" onSubmit={handleLogin}>
                <div className="form-group">
                    <label>ユーザーID</label>
                    <input
                        type="text"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        placeholder="IDを入力"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>パスワード</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="パスワードを入力"
                        required
                    />
                </div>

                <div className="button-group horizontal" style={{ marginTop: '15px' }}>
                    <button type="submit" className="btn btn-outline" style={{ width: '100%' }}>
                        ログイン
                    </button>
                </div>
            </form>
        </div>
    );
}

// ==========================================
// 2. トップページ
// ==========================================
function Top({ setPage }) {
    return (
        <div className="card-container">
            <h1 className="main-title">献立管理ノート</h1>

            <div className="button-group vertical">
                <button className="btn btn-outline" onClick={() => setPage('menuCreate')}>
                    献立を登録する
                </button>
                <button className="btn btn-outline" onClick={() => setPage('menuDisplay')}>
                    献立を表示する
                </button>
                <button className="btn btn-outline" onClick={() => setPage('protein')}>
                    タンパク質を計算する
                </button>
            </div>

            <div className="footer-action center">
                <button className="btn btn-small" onClick={() => setPage('login')}>
                    ログアウト
                </button>
            </div>
        </div>
    );
}

// ==========================================
// 3. 献立登録画面
// ==========================================
function MenuCreate({ setPage }) {
    const [year, setYear] = useState('');
    const [month, setMonth] = useState('');
    const [day, setDay] = useState('');
    const [mealType, setMealType] = useState('朝食');
    const [menuInfo, setMenuInfo] = useState('');
    const [dishName, setDishName] = useState('');

    const datePickerRef = useRef(null);

    const handleCalendarClick = () => {
        if (datePickerRef.current) {
            if (typeof datePickerRef.current.showPicker === 'function') {
                datePickerRef.current.showPicker();
            } else {
                datePickerRef.current.click();
            }
        }
    };

    const handleDateSelect = (e) => {
        const val = e.target.value;
        if (val) {
            const [y, m, d] = val.split('-');
            setYear(y);
            setMonth(m);
            setDay(d);
        }
    };

    const handleRegister = async () => {
        if (!year.trim() || !month.trim() || !day.trim() || !menuInfo.trim() || !dishName.trim()) {
            alert('未入力の項目があります。すべての項目を入力してください。');
            return;
        }

        const formattedDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        try {
            const response = await fetch(`${API_BASE_URL}/menu-plans`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    date: formattedDate,
                    mealType: mealType,
                    menuInfo: menuInfo,
                    dishName: dishName,
                }),
            });

            if (response.ok) {
                alert('登録が完了しました！');
                setPage('menuDisplay');
            } else {
                alert('登録に失敗しました');
            }
        } catch (error) {
            console.error('通信エラー:', error);
            alert('サーバーと通信できませんでした');
        }
    };

    return (
        <div className="card-container">
            <h1 className="main-title">献立登録</h1>

            <div className="main-content">
                <div className="form-group">
                    <label>日付を選択</label>
                    <div className="date-input-group" style={{ position: 'relative' }}>
                        <input type="text" className="input-short" value={year} placeholder="YYYY" onChange={(e) => setYear(e.target.value)} /> 年
                        <input type="text" className="input-short" value={month} placeholder="MM" onChange={(e) => setMonth(e.target.value)} /> 月
                        <input type="text" className="input-short" value={day} placeholder="DD" onChange={(e) => setDay(e.target.value)} /> 日

                        <span
                            className="calendar-icon"
                            role="img"
                            aria-label="calendar"
                            style={{ cursor: 'pointer', marginLeft: '8px' }}
                            onClick={handleCalendarClick}
                            title="カレンダーから選択"
                        >
                            📅
                        </span>

                        <input
                            type="date"
                            ref={datePickerRef}
                            onChange={handleDateSelect}
                            style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>食事区分を選択</label>
                    <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
                        <option value="朝食">朝食</option>
                        <option value="昼食">昼食</option>
                        <option value="夕食">夕食</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>献立情報</label>
                    <input
                        type="text"
                        value={menuInfo}
                        maxLength={100}
                        onChange={(e) => setMenuInfo(e.target.value)}
                        placeholder="（例: 和食セット）"
                    />
                </div>

                <div className="form-group">
                    <label>料理名</label>
                    <textarea
                        rows={5}
                        value={dishName}
                        maxLength={500}
                        onChange={(e) => setDishName(e.target.value)}
                        placeholder="（例: 焼き魚、味噌汁、ご飯）"
                    />
                </div>
            </div>

            <div className="navigation-footer">
                <button className="btn btn-small" onClick={() => setPage('top')}>
                    トップページ
                </button>
                <button className="btn btn-outline" onClick={handleRegister}>
                    献立を登録する
                </button>
            </div>
        </div>
    );
}

// ==========================================
// 4. 献立編集画面
// ==========================================
function MenuEdit({ setPage, editingMeal }) {
    const initialDate = editingMeal?.date ? editingMeal.date.split('-') : ['', '', ''];

    const [year, setYear] = useState(initialDate[0] || '');
    const [month, setMonth] = useState(initialDate[1] || '');
    const [day, setDay] = useState(initialDate[2] || '');
    const [mealType, setMealType] = useState(editingMeal?.mealType || '朝食');
    const [menuInfo, setMenuInfo] = useState(editingMeal?.menuInfo || '');
    const [dishName, setDishName] = useState(editingMeal?.dishName || '');

    const datePickerRef = useRef(null);

    const handleCalendarClick = () => {
        if (datePickerRef.current) {
            if (typeof datePickerRef.current.showPicker === 'function') {
                datePickerRef.current.showPicker();
            } else {
                datePickerRef.current.click();
            }
        }
    };

    const handleDateSelect = (e) => {
        const val = e.target.value;
        if (val) {
            const [y, m, d] = val.split('-');
            setYear(y);
            setMonth(m);
            setDay(d);
        }
    };

    const handleUpdate = async () => {
        if (!year.trim() || !month.trim() || !day.trim() || !menuInfo.trim() || !dishName.trim()) {
            alert('未入力の項目があります。すべての項目を入力してください。');
            return;
        }

        if (!editingMeal) {
            alert('編集対象が正しく選択されていません');
            return;
        }

        const formattedDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        try {
            const response = await fetch(`${API_BASE_URL}/menu-plans/${editingMeal.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    date: formattedDate,
                    mealType: mealType,
                    menuInfo: menuInfo,
                    dishName: dishName,
                }),
            });

            if (response.ok) {
                alert('更新しました');
                setPage('menuDisplay');
            } else {
                alert('更新に失敗しました');
            }
        } catch (error) {
            console.error('通信エラー:', error);
            alert('更新処理でエラーが発生しました');
        }
    };

    return (
        <div className="card-container">
            <h1 className="main-title">献立編集</h1>

            <div className="main-content">
                <div className="form-group">
                    <label>日付を選択</label>
                    <div className="date-input-group" style={{ position: 'relative' }}>
                        <input type="text" className="input-short" value={year} placeholder="YYYY" onChange={(e) => setYear(e.target.value)} /> 年
                        <input type="text" className="input-short" value={month} placeholder="MM" onChange={(e) => setMonth(e.target.value)} /> 月
                        <input type="text" className="input-short" value={day} placeholder="DD" onChange={(e) => setDay(e.target.value)} /> 日

                        <span
                            className="calendar-icon"
                            role="img"
                            aria-label="calendar"
                            style={{ cursor: 'pointer', marginLeft: '8px' }}
                            onClick={handleCalendarClick}
                            title="カレンダーから選択"
                        >
                            📅
                        </span>

                        <input
                            type="date"
                            ref={datePickerRef}
                            onChange={handleDateSelect}
                            style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>食事区分を選択</label>
                    <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
                        <option value="朝食">朝食</option>
                        <option value="昼食">昼食</option>
                        <option value="夕食">夕食</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>献立情報</label>
                    <input
                        type="text"
                        value={menuInfo}
                        maxLength={100}
                        onChange={(e) => setMenuInfo(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>料理名</label>
                    <textarea
                        rows={5}
                        value={dishName}
                        maxLength={500}
                        onChange={(e) => setDishName(e.target.value)}
                    />
                </div>
            </div>

            <div className="navigation-footer">
                <button className="btn btn-small" onClick={() => setPage('menuDisplay')}>
                    献立一覧へ
                </button>
                <button className="btn btn-outline" onClick={handleUpdate}>
                    更新を保存する
                </button>
            </div>
        </div>
    );
}

// ==========================================
// 5. 献立表示画面（日付検索機能を追加）
// ==========================================
function MenuDisplay({ setPage, setEditingMeal }) {
    const [meals, setMeals] = useState([]);

    // 日付絞り込み用のステート
    const [searchYear, setSearchYear] = useState('');
    const [searchMonth, setSearchMonth] = useState('');
    const [searchDay, setSearchDay] = useState('');

    const searchDatePickerRef = useRef(null);

    const fetchMeals = () => {
        fetch(`${API_BASE_URL}/menu-plans`)
            .then((res) => res.json())
            .then((data) => setMeals(data))
            .catch((error) => console.error('取得エラー:', error));
    };

    useEffect(() => {
        fetchMeals();
    }, []);

    // カレンダーアイコン押下時の処理
    const handleSearchCalendarClick = () => {
        if (searchDatePickerRef.current) {
            if (typeof searchDatePickerRef.current.showPicker === 'function') {
                searchDatePickerRef.current.showPicker();
            } else {
                searchDatePickerRef.current.click();
            }
        }
    };

    // カレンダー選択時の処理
    const handleSearchDateSelect = (e) => {
        const val = e.target.value;
        if (val) {
            const [y, m, d] = val.split('-');
            setSearchYear(y);
            setSearchMonth(m);
            setSearchDay(d);
        }
    };

    // 日付リセット処理
    const handleClearDate = () => {
        setSearchYear('');
        setSearchMonth('');
        setSearchDay('');
    };

    // 編集・削除処理
    const handleEdit = (meal) => {
        setEditingMeal(meal);
        setPage('menuEdit');
    };

    const handleDelete = async (id) => {
        if (!window.confirm('この献立を削除してもよろしいですか？')) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/menu-plans/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                alert('削除しました');
                fetchMeals();
            } else {
                alert('削除に失敗しました');
            }
        } catch (error) {
            console.error('削除エラー:', error);
            alert('削除処理でエラーが発生しました');
        }
    };

    // ★ 選択された日付に合わせてフィルタリング
    const filteredMeals = meals.filter((meal) => {
        if (!searchYear && !searchMonth && !searchDay) {
            return true; // 日付未指定時はすべて表示
        }

        // 入力がある場合、フォーマットを YYYY-MM-DD に統一して比較
        const targetDate = `${searchYear}-${String(searchMonth).padStart(2, '0')}-${String(searchDay).padStart(2, '0')}`;
        return meal.date === targetDate;
    });

    return (
        <div className="card-container">
            <h1 className="main-title">登録済み献立一覧</h1>

            {/* ★ 日付選択検索エリア */}
            <div className="form-group" style={{ alignItems: 'center', marginTop: '15px' }}>
                <label style={{ fontSize: '16px' }}>表示する日付を選択</label>
                <div className="date-input-group" style={{ position: 'relative' }}>
                    <input
                        type="text"
                        className="input-short"
                        value={searchYear}
                        placeholder="YYYY"
                        onChange={(e) => setSearchYear(e.target.value)}
                    /> 年
                    <input
                        type="text"
                        className="input-short"
                        value={searchMonth}
                        placeholder="MM"
                        onChange={(e) => setSearchMonth(e.target.value)}
                    /> 月
                    <input
                        type="text"
                        className="input-short"
                        value={searchDay}
                        placeholder="DD"
                        onChange={(e) => setSearchDay(e.target.value)}
                    /> 日

                    <span
                        className="calendar-icon"
                        role="img"
                        aria-label="calendar"
                        style={{ cursor: 'pointer', marginLeft: '8px' }}
                        onClick={handleSearchCalendarClick}
                        title="カレンダーから選択"
                    >
                        📅
                    </span>

                    <input
                        type="date"
                        ref={searchDatePickerRef}
                        onChange={handleSearchDateSelect}
                        style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
                    />

                    {(searchYear || searchMonth || searchDay) && (
                        <button
                            className="btn btn-small"
                            onClick={handleClearDate}
                            style={{ marginLeft: '10px', backgroundColor: '#f0f0f0', border: '1px solid #ccc' }}
                        >
                            全件表示
                        </button>
                    )}
                </div>
            </div>

            {/* 献立一覧カードグリッド */}
            <div className="menu-grid">
                {filteredMeals.length === 0 ? (
                    <p style={{ textAlign: 'center', padding: '20px', gridColumn: '1 / -1' }}>
                        該当する献立はありません
                    </p>
                ) : (
                    filteredMeals.map((meal) => (
                        <div key={meal.id} className="menu-card">
                            <div className="form-group">
                                <label>日付</label>
                                <input type="text" value={meal.date || ''} readOnly />
                            </div>
                            <div className="form-group">
                                <label>食事区分</label>
                                <input type="text" value={meal.mealType || ''} readOnly />
                            </div>
                            <div className="form-group">
                                <label>献立情報</label>
                                <input type="text" value={meal.menuInfo || ''} readOnly />
                            </div>
                            <div className="form-group">
                                <label>料理名</label>
                                <textarea rows={5} value={meal.dishName || ''} readOnly />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
                                <button
                                    className="btn btn-small"
                                    style={{ backgroundColor: '#4CAF50', color: '#fff', border: 'none' }}
                                    onClick={() => handleEdit(meal)}
                                >
                                    編集する
                                </button>
                                <button
                                    className="btn btn-small"
                                    style={{ backgroundColor: '#ff4d4d', color: '#fff', border: 'none' }}
                                    onClick={() => handleDelete(meal.id)}
                                >
                                    削除する
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="navigation-footer center-flex" style={{ marginTop: '20px' }}>
                <button className="btn btn-small" onClick={() => setPage('top')}>
                    トップページ
                </button>
            </div>
        </div>
    );
}

// ==========================================
// メインコンポーネント
// ==========================================
export default function App() {
    const [currentPage, setCurrentPage] = useState('login');
    const [editingMeal, setEditingMeal] = useState(null);

    return (
        <div className="app-container">
            {currentPage === 'login' && <Login setPage={setCurrentPage} />}
            {currentPage === 'top' && <Top setPage={setCurrentPage} />}
            {currentPage === 'menuCreate' && <MenuCreate setPage={setCurrentPage} />}
            {currentPage === 'menuEdit' && (
                <MenuEdit setPage={setCurrentPage} editingMeal={editingMeal} />
            )}
            {currentPage === 'menuDisplay' && (
                <MenuDisplay setPage={setCurrentPage} setEditingMeal={setEditingMeal} />
            )}
            {currentPage === 'protein' && <ProteinCalculator setPage={setCurrentPage} />}
        </div>
    );
}