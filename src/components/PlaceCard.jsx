function PlaceCard(props) {
  return (
    <div className="place-card">
      {/* ส่วนรูปภาพของสถานที่ */}
      <img src={props.image} alt={props.name} />

      {/* ส่วนเนื้อหาในการ์ด */}
      <div className="place-content">
        <h2>{props.name}</h2>
        
        {/* จัดกลุ่มป้ายแท็กให้แสดงผลต่อกันอย่างสวยงาม */}
        <div className="place-tags">
          <p>📍 {props.province}</p>
          <p>🏷️ {props.type}</p>
        </div>
        
        {/* รายละเอียดเนื้อหา */}
        <p className="place-desc">{props.description}</p>
      </div>
    </div>
  );
}

export default PlaceCard;