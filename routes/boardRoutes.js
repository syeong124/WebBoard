//express module 불러오기
const express = require('express');
//라우터 생성
const router = express.Router();
//라우팅 설정
router.route('/write')
.get((req,res)=>{
    res.render('write');
})
.post(async(req,res)=>{
    //post data 열기
    const {userid, title, content} =req.body;
    if( !userid || !title || !content) {
        return res.status(400).send('필수값이 입력되지 않았습니다.');
    }
    //mysql 모듈 불러오기
    const dbConn = require('../db/dbConnect');
   
    // 글 등록
    try{
        let sql=`insert into board values(NULL, '${userid}', '${title}', '${content}', 0, now(), '')`;
        let [results] = await dbConn.query(sql);
        console.log('글 등록 성공:', results);
        return res.render('write_res', {error:false});
    } catch (err) {
        console.error('쿼리 실행 오류:', err);
        return res.status(400).send('쿼리 실행 오류');
    }

});
//글 보기
router.route('/view/:idx')
.get(async (req,res)=>{
    let idx = req.params.idx;
    // db 연결
    let dbConn = require ('../db/dbConnect');
    
    function n12br(str){
        if( typeof str !== 'string') return str;
        return str.replace(/\n/g,'<br>');
    }

    try{
        let sql = `select * from board where idx = ${idx}`;
        let [rows] = await dbConn.query(sql);
        if(rows.length ==0) return res.status(400).send('글이 존재하지 않습니다.');
        return res.render ('view', {row: rows[0]});
    } catch(err) {
        console.error(`${idx} 글번호 조회 오류:`, err);
        return res.status(400).send('글 조회 오류');
    }
});

//글 수정
router.route("/edit/:idx")
.get(async (req,res) => {
    let idx = req.params.idx;
    // db 연결
    let dbConn = require ('../db/dbConnect');
    
    function n12br(str){
        if( typeof str !== 'string') return str;
        return str.replace(/\n/g,'<br>');
    }

    try{
        let sql = `select * from board where idx = ${idx}`;
        let [rows] = await dbConn.query(sql);
        if(rows.length ==0) return res.status(400).send('글이 존재하지 않습니다.');
        return res.render ('edit', {row: rows[0]});
    } catch(err) {
        console.error(`${idx} 글번호 조회 오류:`, err);
        return res.status(400).send('글 조회 오류');
    }
});
.post(async (req,res)=> {

});

//글 삭제
router.route('/del/:idx')
.get(async (req,res)=>{
    let idx = req.params.idx;
    return res.render('del');
})
.post(async (req,res)=>{
    let idx =req.params.idx;
});

module.exports =router;