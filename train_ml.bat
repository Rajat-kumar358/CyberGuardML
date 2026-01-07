@echo off
echo.
echo ====================================
echo  CYBERGARD ML MODEL TRAINER
echo ====================================
echo.
echo Installing dependencies...
pip install -r requirements.txt
echo.
echo Training ML Models...
python train_model.py
echo.
pause
