package model;

import java.sql.Date;
import java.text.SimpleDateFormat;

public class Contrato {
    private int id;
    private int idProfissional;
    private int idUsuario;
    private int idAnuncio;
    private Date dataInicio;
    private Date dataFim;
    private boolean status;
    public Contrato(){
        this.id = -1; this.idProfissional = -1; this.idUsuario = -1; this.idAnuncio = -1;
        this.dataInicio = null; this.dataFim = null; this.status = false;
    }
    public Contrato(int id, int idProfissional, int idUsuario, int idAnuncio, Date dataInicio, Date dataFim, boolean status){
        this.id = id; this.idProfissional = idProfissional; this.idUsuario = idUsuario; this.idAnuncio = idAnuncio;
        this.dataInicio = dataInicio; this.dataFim = dataFim; this.status = status;
    }
    public Contrato(int idProfissional, int idUsuario, int idAnuncio, Date dataInicio, Date dataFim, boolean status){
        this.idProfissional = idProfissional; this.idUsuario = idUsuario; this.idAnuncio = idAnuncio;
        this.dataInicio = dataInicio; this.dataFim = dataFim; this.status = status;
    }
    public Contrato(int idProfissional, int idUsuario, int idAnuncio, String dataInicio, String dataFim, boolean status){
        this.idProfissional = idProfissional; this.idUsuario = idUsuario; this.idAnuncio = idAnuncio;
        this.dataInicio = converterStringParaData(dataInicio); this.dataFim = converterStringParaData(dataFim); this.status = status;
    }
    public void setId(int id){
        this.id = id;
    }
    public void setIdProfissional(int idProfissional){
        this.idProfissional = idProfissional;
    }
    public void setIdUsuario(int idUsuario){
        this.idUsuario = idUsuario;
    }
    public void setIdAnuncio(int idAnuncio){
        this.idAnuncio = idAnuncio;
    }
    public void setDataInicio(Date dataInicio){
        this.dataInicio = dataInicio;
    }
    public void setDataFim(Date dataFim){
        this.dataFim = dataFim;
    }
    public void setStatus(boolean status){
        this.status = status;
    }
    public int getId(){
        return this.id;
    }
    public int getIdProfissional(){
        return this.idProfissional;
    }
    public int getIdUsuario(){
        return this.idUsuario;
    }
    public int getIdAnuncio(){
        return this.idAnuncio;
    }
    public Date getDataInicio(){
        return this.dataInicio;
    }
    public Date getDataFim(){
        return this.dataFim;
    }
    public boolean getStatus(){
        return this.status;
    }
    public Date converterStringParaData(String data){
        try {
            SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
            Date dataDate = new Date(sdf.parse(data).getTime());
            return dataDate;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }
}
